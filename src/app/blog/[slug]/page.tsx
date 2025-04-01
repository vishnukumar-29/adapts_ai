import { Metadata } from "next";
import BlogDetails from "@/components/blog-details/BlogDetails";
import Hero from "@/components/blog-details/Hero";
import BackToTop from "@/components/common/BackToTop";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import FastTrack from "@/components/FastTrack";
import { blogPostApi, blogTagsApi } from "@/utils/apis/apiLists";

interface PageProps {
  params: Promise<{
    slug: any;
  }>;
}

interface BlogCardData {
  slug: string;
  authorName: string;
  created: string;
  postBody: string;
  featuredImage: string | any;
  metaDescription: string;
  htmlTitle: string;
}

async function getData() {
  const blogPostResponse = await blogPostApi();
  return {
    blogPostResponse: blogPostResponse?.results || [],
  };
}

async function getTagData() {
  const blogPostTagResponse = await blogTagsApi();
  return {
    blogPostTagResponse: blogPostTagResponse?.results || [],
  };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { blogPostResponse } = await getData();

  const updatedDetails = blogPostResponse.find(
    (item: BlogCardData) =>
      item.slug.replace(/^\/?blog\//, "") === slug.replace(/^\/?blog\//, "")
  );
  return {
    title: updatedDetails?.htmlTitle || "Default Blog Title",
    description: updatedDetails?.metaDescription || "Default description",
    openGraph: {
      title: updatedDetails?.htmlTitle || "Default Blog Title",
      description: updatedDetails?.metaDescription || "Default description",
      images: updatedDetails?.featuredImage
        ? [{ url: updatedDetails.featuredImage }]
        : [{ url: "/default-image.jpg" }],
    },
  };
}

export default async function BlogPage({ params }: PageProps) {
  const { slug } = await params;
  const { blogPostResponse } = await getData();
  const { blogPostTagResponse } = await getTagData();

  const updatedDetails = blogPostResponse.find(
    (item: BlogCardData) =>
      item.slug.replace(/^\/?blog\//, "") === slug.replace(/^\/?blog\//, "")
  );
  const recommendedBlog = blogPostResponse
    .filter((val: any) => val.slug.replace(/^\/?blog\//, "") !== slug)
    .sort(
      (
        a: { created: string | number | Date },
        b: { created: string | number | Date }
      ) => new Date(b.created).getTime() - new Date(a.created).getTime()
    )[0];

  return (
    <div className="overflow-clip">
      <div className="bg-pricing-hero bg-center bg-cover bg-no-repeat">
        <Navbar />
        <Hero title={updatedDetails?.htmlTitle || "Blog"} />
      </div>

      <BlogDetails
        content={updatedDetails}
        tags={blogPostTagResponse}
        recommendedBlog={recommendedBlog}
      />
      <FastTrack />
      <Footer className="mt-[100px] lg:mt-[140px]" />
      <BackToTop />
    </div>
  );
}
