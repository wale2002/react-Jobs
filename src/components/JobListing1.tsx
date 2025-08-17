import { useState } from "react";
import { FaMapMarker } from "react-icons/fa";
import { Link } from "react-router-dom";
const JobListing1 = ({ job }) => {
  //   const [] = useState(false); simply initially the the state change to false
  const [showFullDescription, setShowFullDescription] = useState(false);

  let description = job.description;
  if (!showFullDescription) {
    description = description.substring(0, 90) + "...";
    //this logic limits the number of fields in description
  }

  return (
    <div
      key={job.id} // Added unique key
      className="bg-white rounded-xl shadow-md relative"
    >
      <div className="p-4">
        <div className="mb-6">
          <div className="text-gray-600 my-2">{job.type}</div>
          <h3 className="text-xl font-bold">{job.title}</h3>
        </div>
        {/* hence,replacing description variable with job.description hence effecting useState */}
        <div className="mb-5">{description}</div>
        <button
          onClick={() => setShowFullDescription((prevState) => !prevState)}
          className="text-indigo-500 mb-5 hover:text-indigo-60"
        >
          {/* onClick in setShowFullDescription(!showFullDescription) is used to display full description by changing false to true  */}
          {showFullDescription ? "Less" : "More"}
          {/* This determines whats been displayed  */}
        </button>
        <h3 className="text-indigo-500 mb-2">{job.salary}</h3>
        <div className="border border-gray-100 mb-5"></div>
        <div className="flex flex-col lg:flex-row justify-between mb-4">
          <div className="text-orange-700 mb-3">
            <FaMapMarker className="inline text-lg mb-1 mr-1" />
            {job.location}
          </div>
          <Link
            to={`/jobs/${job.id}`} // Dynamic link
            className="h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-center text-sm"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobListing1;
