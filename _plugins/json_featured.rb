require 'json'

module Jekyll

  class JSONFeaturedGenerator < Generator
    safe true

    def generate(site)

      output = site.posts.docs.reverse.first(4).map do |post|
        thumbnail = post.data["thumbnail"]
        {
          "title": post.data["title"],
          "categories": post.data["categories"],
          "thumbnail": thumbnail && "#{site.config['url']}#{site.config['baseurl']}#{thumbnail}"
        }
      end

      page = PageWithoutAFile.new(site, site.source, '', 'featured.json')
      page.content = output.to_json
      site.pages << page
    end

  end

end
