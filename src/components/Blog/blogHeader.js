import { Link } from "gatsby"
import { getImage, GatsbyImage } from "gatsby-plugin-image"
import React from "react"
import Fade from "react-reveal/Fade"

const BlogHeader = ({ post }) => {
  const image = getImage(post.node.frontmatter.featuredimage)

  return (
    <div className="overflow-hidden rounded-xl m-4 mt-24">
      <Fade duration={1800}>
        <div className="flex flex-row xxs:flex-col-reverse xs:flex-col-reverse sm:flex-row mb-6">

          {/* TEXT */}
          <div className="max-h-80 w-11/12 xxs:ml-0 sm:ml-5 sm:mr-5 
                          xxs:mt-5 flex flex-col justify-center text-toska
                          p-8 rounded-xl xxs:w-full sm:w-full lg:w-full">

            <Link to={post.node.fields.slug} className="no-underline">
              <h1 className="text-toska text-2xl sm:text-3xl font-semibold leading-snug">
                {post.node.frontmatter.title}
              </h1>
            </Link>

            <p className="text-black opacity-80 mt-4 text-sm sm:text-lg">
              {post.node.frontmatter.description}
            </p>

            <span className="text-black text-sm mt-4 opacity-70">
              RSUP Dr. Sitanala • {post.node.frontmatter.date}
            </span>
          </div>

          {/* IMAGE */}
          <div className="my-5 mr-5 xxs:w-full sm:w-full lg:w-full">
            <div className="overflow-hidden rounded-xl">
              {post.node.frontmatter.featuredimage && (
                <Link to={post.node.fields.slug}>
                  <GatsbyImage
                    image={image}
                    alt={post.node.frontmatter.title}
                    layout="fullWidth"
                    formats={["auto", "webp", "avif"]}
                    quality={100}
                    className="rounded-xl"
                  />
                </Link>
              )}
            </div>
          </div>

        </div>
      </Fade>
    </div>
  )
}

export default BlogHeader
