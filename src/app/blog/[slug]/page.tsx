import BlogDetails from "@/components/blog-details/BlogDetails";
import Hero from "@/components/blog-details/Hero";
import BackToTop from "@/components/common/BackToTop";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import { blogPostApi } from "@/utils/apis/apiLists";
async function getData() {
  const blogPostResponse = await blogPostApi();
  if (!blogPostResponse) {
    console.log("safdasdf");
  }
  return {
    blogPostResponse: blogPostResponse.results,
  };
}
export default async function Home() {
  const { blogPostResponse } = await getData();
  return (
    <div className="overflow-hidden">
      <div className="bg-pricing-hero bg-center bg-cover bg-no-repeat">
        <Navbar />
        <Hero />
      </div>
      {/* <BlogDetails content={blogPostResponse} /> */}
      <BlogDetails />
      <FastTrack />
      <Faq />
      <Footer />
      <BackToTop />
    </div>
  );
}
