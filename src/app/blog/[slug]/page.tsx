import BlogDetails from "@/components/blog-details/BlogDetails";
import Hero from "@/components/blog-details/Hero";
import BackToTop from "@/components/common/BackToTop";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import { blogPostApi, blogTagsApi } from "@/utils/apis/apiLists";
import { generateMetadata } from "@/app/layout";
import Head from "next/head";
import { GetStaticProps, GetStaticPaths } from "next";

interface BlogCardData {
  slug: string;
  authorName: string;
  created: string;
  postBody: string;
  featuredImage: string | any;
  metaDescription: string;
  htmlTitle: string;
}

interface BlogPageProps {
  params: { slug: string };
}

async function getData() {
  const blogPostResponse = await blogPostApi();
  return {
    blogPostResponse: blogPostResponse?.results || [],
  };
}

async function getTagData() {
  const blogPostTagResponse = await blogTagsApi();
  if (!blogPostTagResponse) {
    console.log("safdasdf");
  }
  return {
    blogPostTagResponse: blogPostTagResponse.results,
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { blogPostResponse } = await getData();
  const { slug } = params;

  const updatedDetails = blogPostResponse.find((item: BlogCardData) => {
    return (
      item.slug.replace(/^\/?blog\//, "") === slug.replace(/^\/?blog\//, "")
    );
  });

  

  const meta = generateMetadata({
    description: updatedDetails?.metaDescription || "Default description",
  });

   const { blogPostTagResponse } = await getTagData();
   console.log(blogPostTagResponse, "blogPostTagResponse");

  return (
    <div className="overflow-clip">
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta property="og:title" content={meta.openGraph.title} />
        <meta property="og:description" content={meta.openGraph.description} />
        <meta property="og:image" content={meta.openGraph.images} />
      </Head>
      <div className="bg-pricing-hero bg-center bg-cover bg-no-repeat">
        <Navbar />
        <Hero title={updatedDetails?.htmlTitle || "Blog"} />
      </div>
      <BlogDetails content={updatedDetails} tags={blogPostTagResponse} />
      <FastTrack />
      <Faq />
      <Footer />
      <BackToTop />
    </div>
  );
}
