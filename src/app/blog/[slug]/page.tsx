import { Metadata } from "next";
import BlogDetails from "@/components/blog-details/BlogDetails";
import Hero from "@/components/blog-details/Hero";
import BackToTop from "@/components/common/BackToTop";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import { blogPostApi, blogTagsApi } from "@/utils/apis/apiLists";

// ✅ Define the correct type structure for `params`
interface PageProps {
  params: Promise<{
    slug: any;
  }>;
}

// ✅ Define the Blog Data structure
interface BlogCardData {
  slug: string;
  authorName: string;
  created: string;
  postBody: string;
  featuredImage: string | any;
  metaDescription: string;
  htmlTitle: string;
}

// ✅ Fetch blog post data
async function getData() {
  const blogPostResponse = await blogPostApi();
  return {
    blogPostResponse: blogPostResponse?.results || [],
  };
}

// ✅ Fetch tag data
async function getTagData() {
  const blogPostTagResponse = await blogTagsApi();
  return {
    blogPostTagResponse: blogPostTagResponse?.results || [],
  };
}

// ✅ Generate metadata dynamically based on the slug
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

// ✅ Render the blog page based on the slug
export default async function BlogPage({ params }: PageProps) {
  const { slug } = await params;
  const { blogPostResponse } = await getData();
  const { blogPostTagResponse } = await getTagData();

  const updatedDetails = blogPostResponse.find(
    (item: BlogCardData) =>
      item.slug.replace(/^\/?blog\//, "") === slug.replace(/^\/?blog\//, "")
  );

  return (
    <div className="overflow-clip">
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
