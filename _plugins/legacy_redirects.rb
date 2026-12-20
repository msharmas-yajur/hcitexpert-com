# Keeps old WordPress and Blogger addresses working.
#
# Most posts and pages carry `original_url:` (their address before the move to
# Jekyll). Where that path differs from the page's current URL, this writes a
# small redirect page at the old path, so inbound links and search results that
# still use the old address land on the right page instead of a 404.
#
# Runs in the GitHub Actions build (.github/workflows/jekyll.yml), which allows
# custom plugins.
require "uri"

module HCITExpert
  class LegacyRedirectPage < Jekyll::Page
    def initialize(site, dir, target, title)
      @site = site
      @base = site.source
      @dir  = dir
      @name = "index.html"
      process(@name)
      @content = ""
      @data = {
        "layout"   => nil,
        "sitemap"  => false,
        "redirect_target" => target,
        "redirect_title"  => title,
      }
    end

    def render_with_liquid?
      false
    end

    def output
      target = site.config["url"].to_s.chomp("/") + data["redirect_target"]
      esc = target.gsub("&", "&amp;").gsub('"', "&quot;")
      title = data["redirect_title"].to_s.gsub("&", "&amp;").gsub("<", "&lt;")
      <<~HTML
        <!DOCTYPE html>
        <html lang="en-IN">
        <head>
        <meta charset="utf-8">
        <title>#{title}</title>
        <link rel="canonical" href="#{esc}">
        <meta http-equiv="refresh" content="0; url=#{esc}">
        <script>location.replace("#{esc}" + location.hash)</script>
        </head>
        <body><p>This page has moved to <a href="#{esc}">#{esc}</a>.</p></body>
        </html>
      HTML
    end
  end

  class LegacyRedirects < Jekyll::Generator
    safe true
    priority :lowest

    def generate(site)
      taken = {}
      (site.pages + site.posts.docs + site.collections.values.flat_map(&:docs)).each do |d|
        taken[normalise(d.url)] = true
      end
      made = 0
      (site.posts.docs + site.collections.values.flat_map(&:docs)).uniq.each do |doc|
        orig = doc.data["original_url"].to_s
        next if orig.empty?
        path = begin
          URI.parse(orig).path.to_s
        rescue URI::InvalidURIError
          next
        end
        next if path.empty? || path == "/"
        key = normalise(path)
        next if taken[key]
        dir = key.sub(%r{\A/}, "")
        site.pages << LegacyRedirectPage.new(site, dir, doc.url, doc.data["title"])
        taken[key] = true
        made += 1
      end
      Jekyll.logger.info "Legacy redirects:", "#{made} old addresses redirected"
    end

    private

    def normalise(path)
      p = path.sub(%r{/index\.html\z}, "/")
      p = "/" + p unless p.start_with?("/")
      p.end_with?("/") ? p : p + "/"
    end
  end
end
