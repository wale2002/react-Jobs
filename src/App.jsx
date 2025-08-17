// import {
//   Route,
//   createBrowserRouter,
//   createRoutesFromElements,
//   RouterProvider,
// } from 'react-router-dom';
// import MainLayout from './layouts/MainLayout';
// import HomePage from './pages/HomePage';
// import JobsPage from './pages/JobsPage';
// import NotFoundPage from './pages/NotFoundPage';
// import JobPage, { jobLoader } from './pages/JobPage';
// import AddJobPage from './pages/AddJobPage';
// import EditJobPage from './pages/EditJobPage';

// const App = () => {
//   // Add New Job
//   const addJob = async (newJob) => {
//     const res = await fetch('/api/jobs', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(newJob),
//     });
//     return;
//   };

//   // Delete Job
//   const deleteJob = async (id) => {
//     const res = await fetch(`/api/jobs/${id}`, {
//       method: 'DELETE',
//     });
//     return;
//   };

//   // Update Job
//   const updateJob = async (job) => {
//     const res = await fetch(`/api/jobs/${job.id}`, {
//       method: 'PUT',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(job),
//     });
//     return;
//   };

//   const router = createBrowserRouter(
//     createRoutesFromElements(
//       <Route path='/' element={<MainLayout />}>
//         <Route index element={<HomePage />} />
//         <Route path='/jobs' element={<JobsPage />} />
//         <Route path='/add-job' element={<AddJobPage addJobSubmit={addJob} />} />
//         <Route
//           path='/edit-job/:id'
//           element={<EditJobPage updateJobSubmit={updateJob} />}
//           loader={jobLoader}
//         />
//         <Route
//           path='/jobs/:id'
//           element={<JobPage deleteJob={deleteJob} />}
//           loader={jobLoader}
//         />
//         <Route path='*' element={<NotFoundPage />} />
//       </Route>
//     )
//   );

//   return <RouterProvider router={router} />;
// };
// export default App;

// const App = () => {
//   const name = "femi";
//   const loggedIn = true;
//   // using conditionals
//   // if (loggedIn) {
//   //   return <h1>Hello member</h1>;
//   // }
//   return (
//     <>
//       <div className="text-5xl">App</div>
//       <p>hello {name}</p>
//       {/* && used to return only one block condition */}
//       {loggedIn && <h1>hello my boy</h1>}
//     </>
//   );
// };

// export default App;
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
// import Hero1 from "./components/Hero1";
// import Navbar1 from "./components/Navbar1";
// import HomeCards1 from "./components/HomeCards1";
// import JobListings1 from "./components/JobListings1";
// import ViewAllJobs1 from "./components/ViewAllJobs1";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import JobsPage from "./pages/JobsPage";
import NotFoundPage from "./pages/NotFoundPage";
import JobPage, { jobLoader } from "./pages/JobPage";
import AddJobPage from "./pages/AddJobPage";
import EditJobPage from "./pages/EditJobPage";

// we can now use the jobLoader to get a job from another page by its id
const App = () => {
  //Add new Job
  const addJob = async (newJob) => {
    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newJob),
    });
    console.log("response:", res);
    return;
  };
  //Delete Job
  const deleteJob = async (id) => {
    const res = await fetch(`/api/jobs/${id}`, {
      method: "DELETE",
    });
    console.log("response:", res);
    return;
  };
  const updateJob = async (job) => {
    const res = await fetch(`/api/jobs/${job.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(job),
    });
    console.log("response:", res);
    return;
  };
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/add-job" element={<AddJobPage addJobSubmit={addJob} />} />

        <Route
          path="/edit-job/:id"
          element={<EditJobPage updateJobSubmit={updateJob} />}
          loader={jobLoader}
        />
        <Route
          path="/jobs/:id"
          element={<JobPage deleteJob={deleteJob} />}
          loader={jobLoader}
        />
        {/* any route in here will use the layout */}
      </Route>
    )
  );
  return (
    <RouterProvider router={router} />
    // <>
    //   <Navbar1 />

    //   <Hero1 />

    //   <HomeCards1 />

    //   <JobListings1 />

    //   <ViewAllJobs1 />
    // </>
  );
};
export default App;
