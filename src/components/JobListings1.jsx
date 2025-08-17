import { useEffect, useState } from "react";

import JobListing1 from "./JobListing1";
import Spinner from "./Spinner";
const JobListings1 = ({ isHome = false }) => {
  // console.log("Jobs data:", jobs); // Debug to verify data
  // using slice to loop over the first 3 objects in the array
  // const jobListings = isHome ? jobs.slice(0, 3) : jobs; //this simple loops over the first 3 jobs in the list of array
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      const apiUrl = isHome ? "/api/jobs?_limit=3" : "/api/jobs";
      try {
        const res = await fetch(apiUrl);
        const data = await res.json();
        setJobs(data);
      } catch (error) {
        console.log("Error fetching data", error);
      } finally {
        setLoading(false);
        // meaning is currently being fetch and the icon is being indicated,n since useState is originally indicated as true
      }
    };
    fetchJobs();
  }, []);

  return (
    <section className="bg-blue-50 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
          {isHome ? "Recent Jobs" : "Browse Jobs"}
        </h2>

        {loading ? (
          <Spinner loading={loading} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobListing1 key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default JobListings1;
