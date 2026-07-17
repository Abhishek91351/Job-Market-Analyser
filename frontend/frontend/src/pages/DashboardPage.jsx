import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const DashboardPage = () => {


  const navigate = useNavigate();


  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);


  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [company, setCompany] = useState("All");
  const [experience, setExperience] = useState("All");




  useEffect(() => {

    fetchJobs();

  }, []);




  useEffect(() => {

    applyFilters();

  }, [search, location, company, experience, jobs]);






  const fetchJobs = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8000/jobs"
      );


      setJobs(res.data);

      setFilteredJobs(res.data);


    }

    catch(err){

      console.log(err);

    }

  };







  const applyFilters = () => {


    let data=[...jobs];



    if(search !== ""){


      data=data.filter(

        job =>

        job.JobTitle?.toLowerCase()
        .includes(search.toLowerCase())

        ||

        job.Company?.toLowerCase()
        .includes(search.toLowerCase())

      );


    }




    if(location !== "All"){

      data=data.filter(
        job=>job.Location===location
      );

    }





    if(company !== "All"){

      data=data.filter(
        job=>job.Company===company
      );

    }






    if(experience !== "All"){

      data=data.filter(
        job=>job.Experience===experience
      );

    }





    setFilteredJobs(data);


  };






  const locations=[
    ...new Set(
      jobs.map(job=>job.Location)
    )
  ];



  const companies=[
    ...new Set(
      jobs.map(job=>job.Company)
    )
  ];



  const experiences=[
    ...new Set(
      jobs.map(job=>job.Experience)
    )
  ];







return (

<div

style={{

minHeight:"100vh",

background:
"linear-gradient(135deg,#667eea,#764ba2)",

padding:"35px"

}}

>


<div

style={{

maxWidth:"1300px",

margin:"auto"

}}

>



<h1

style={{

color:"white",

textAlign:"center",

fontSize:"42px",

marginBottom:"10px"

}}

>

🚀 Job Opportunity Dashboard

</h1>



<p

style={{

textAlign:"center",

color:"#eee",

fontSize:"18px",

marginBottom:"35px"

}}

>

Explore and filter available opportunities

</p>








{/* FILTER SECTION */}


<div

style={{

background:"rgba(255,255,255,0.15)",

backdropFilter:"blur(15px)",

padding:"25px",

borderRadius:"20px",

display:"flex",

gap:"15px",

flexWrap:"wrap",

marginBottom:"35px"

}}

>




<input

type="text"

placeholder="🔍 Search Job or Company"

value={search}

onChange={
(e)=>setSearch(e.target.value)
}


style={{

padding:"14px",

borderRadius:"12px",

border:"none",

width:"260px",

fontSize:"15px"

}}

/>







<select

value={location}

onChange={
(e)=>setLocation(e.target.value)
}

style={{

padding:"14px",

borderRadius:"12px",

border:"none"

}}

>

<option>
All Locations
</option>


{

locations.map(

(loc,index)=>(

<option

key={index}

value={loc}

>

{loc}

</option>

)

)

}


</select>







<select

value={company}

onChange={
(e)=>setCompany(e.target.value)
}


style={{

padding:"14px",

borderRadius:"12px",

border:"none"

}}

>


<option>
All Companies
</option>


{

companies.map(

(comp,index)=>(

<option

key={index}

value={comp}

>

{comp}

</option>

)

)

}


</select>








<select

value={experience}

onChange={
(e)=>setExperience(e.target.value)
}


style={{

padding:"14px",

borderRadius:"12px",

border:"none"

}}

>


<option>
All Experience
</option>


{

experiences.map(

(exp,index)=>(

<option

key={index}

value={exp}

>

{exp}

</option>

)

)

}


</select>




</div>








<div

style={{

background:"white",

padding:"18px",

borderRadius:"15px",

marginBottom:"25px",

fontSize:"20px",

fontWeight:"600"

}}

>

Total Jobs Found :
<span

style={{

color:"#667eea",

marginLeft:"10px"

}}

>

{filteredJobs.length}

</span>


</div>









{/* JOB CARDS */}


<div

style={{

display:"grid",

gridTemplateColumns:
"repeat(auto-fill,minmax(320px,1fr))",

gap:"25px"

}}

>





{

filteredJobs.length===0 ?


<div

style={{

background:"white",

padding:"40px",

borderRadius:"20px",

textAlign:"center",

fontSize:"20px"

}}

>

No Jobs Found

</div>



:




filteredJobs.map(

(job,index)=>(


<div

key={index}

style={{

background:"white",

borderRadius:"20px",

padding:"25px",

boxShadow:
"0 15px 35px rgba(0,0,0,0.15)",

transition:"0.3s"

}}

>






<h2

style={{

color:"#667eea",

marginBottom:"15px"

}}

>

{job.JobTitle}

</h2>






<p>

🏢

<strong>
 Company:
</strong>

<br/>

{job.Company}

</p>





<p>

📍

<strong>
 Location:
</strong>

<br/>

{job.Location}

</p>






<p>

💼

<strong>
 Experience:
</strong>

<br/>

{job.Experience}

</p>






<div>


<strong>
Skills:
</strong>


<div

style={{

display:"flex",

flexWrap:"wrap",

gap:"8px",

marginTop:"10px"

}}

>


{

job.Skills
?.split(",")
.map(

(skill,i)=>(

<span

key={i}

style={{

background:"#eef2ff",

color:"#4338ca",

padding:"6px 12px",

borderRadius:"20px",

fontSize:"13px"

}}

>

{skill.trim()}

</span>


)

)

}


</div>


</div>








<button

style={{

marginTop:"25px",

width:"100%",

padding:"13px",

background:
"linear-gradient(90deg,#667eea,#764ba2)",

color:"white",

border:"none",

borderRadius:"12px",

fontSize:"16px",

cursor:"pointer"

}}

>

Apply Now

</button>







</div>



)

)



}



</div>







<button

onClick={()=>navigate("/resume")}

style={{

marginTop:"40px",

padding:"14px 35px",

borderRadius:"12px",

border:"none",

background:"white",

color:"#667eea",

fontWeight:"600",

fontSize:"16px",

cursor:"pointer"

}}

>

⬅ Previous

</button>





</div>


</div>


);


};


export default DashboardPage;