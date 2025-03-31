export const dynamic = "force-dynamic";

import React from "react";
import BlogCards from "@/components/blog/BlogCards";
import Featured from "@/components/blog/Featured";
import Hero from "@/components/blog/Hero";
import Newsletter from "@/components/blog/Newsletter";
import BackToTop from "@/components/common/BackToTop";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import { blogPostApi, blogTagsApi } from "@/utils/apis/apiLists";
async function getData() {
  const blogPostResponse = await blogPostApi();
  if (!blogPostResponse) {
    console.log("safdasdf");
  }
  return {
    blogPostResponse: blogPostResponse.results,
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
export default async function Home() {
  const { blogPostResponse } = await getData();
  console.log(blogPostResponse, "blogPostResponse");
  const { blogPostTagResponse } = await getTagData();
  console.log(blogPostTagResponse, "blogPostTagResponse");
  return (
    <div className="overflow-hidden">
      <div className="">
        <div className="bg-pricing-hero bg-center bg-cover bg-no-repeat">
          <Navbar />
          <Hero />
        </div>
      </div>
      <Featured content={blogPostResponse} tags={blogPostTagResponse} />
      <BlogCards content={blogPostResponse} tags={blogPostTagResponse} />
      <Newsletter />
      <FastTrack />
      <Faq />
      <Footer />
      <BackToTop />
    </div>
  );
}
