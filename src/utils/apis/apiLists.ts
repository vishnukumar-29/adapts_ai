import { BLOG_POST_API, BLOG_TAGS_API } from "./apiUrls";
import { fetchApiResponse, GET_METHOD } from "./fetchApiResponse";

export const blogPostApi = () => {
  return fetchApiResponse(GET_METHOD, BLOG_POST_API);
};

export const blogTagsApi = () => {
  return fetchApiResponse(GET_METHOD, BLOG_TAGS_API);
};
