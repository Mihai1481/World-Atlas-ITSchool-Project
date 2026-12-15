import Layout from "../components/Layout";
import { Link } from "react-router-dom";

export default function Page404() {
  return (
    <Layout>
      <Link
        to="/"
        className="btn btn-light bg-white border rounded-3 fw-semibold text-primary px-3 py-2 mb-4 homeBtn"
      >
        Back to list
      </Link>
      <h1>Page not found</h1>
    </Layout>
  );
}
