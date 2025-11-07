import axios from "axios";

export default ({ req }) => {
  if (typeof window === "undefined") {
    //we are on the server
    //request should be made to http://ingress-...
    return axios.create({
      baseURL:
        "http://ingress-nginx-controller.ingress-nginx.svc.cluster.local",
      headers: req.headers,
    });
  } else {
    //we are on borwser
    //requests can be made with base url
    return axios.create({
      baseURL: "/",
    });
  }
};
