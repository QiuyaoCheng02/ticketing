//sign out needs to come from borwser, not server
import { useEffect } from "react";
import useRequest from "../../hooks/use-request";
import Router from "next/router";

export default () => {
  const { doRequest } = useRequest({
    url: "/api/users/signout",
    method: "post",
    body: {},
    onSuccess: () => {
      Router.push("/");
    },
  });
  useEffect(() => {
    doRequest();
  }, []);
  return <div>signin out ...</div>;
};
