import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";


const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#dc2626",
  "#9333ea",
  "#db2777",
];



const AnalyticsPage = () => {


  const navigate = useNavigate();


  const [jobs,setJobs] = useState([]);




  useEffect(()=>{

    fetchJobs();

  },[]);





  const fetchJobs = async()=>{

    try{

      const res =
      await axios.get(
        "http://localhost:8000/jobs"
      );

      setJobs(res.data);


    }
    catch(err){

      console.log(err);

    }

  };






  // COMPANY DATA

  const companyMap={};


  jobs.forEach(job=>{

    companyMap[job.Company] =
    (companyMap[job.Company] || 0)+1;

  });



  const companyData =
  Object.keys(companyMap)
  .map(company=>({

    company,

    jobs:companyMap[company]

  }))
  .slice(0,15);









  // LOCATION DATA


  const locationMap={};


  jobs.forEach(job=>{


    locationMap[job.Location] =
    (locationMap[job.Location] || 0)+1;


  });



  const locationData =
  Object.keys(locationMap)
  .map(location=>({

    name:location,

    value:locationMap[location]

  }));








  // EXPERIENCE DATA


  const experienceMap={};


  jobs.forEach(job=>{


    experienceMap[job.Experience] =
    (experienceMap[job.Experience] || 0)+1;


  });




  const experienceData =
  Object.keys(experienceMap)
  .map(exp=>({

    experience:exp,

    jobs:experienceMap[exp]

  }));







  const totalJobs = jobs.length;


  const totalCompanies =
  new Set(
    jobs.map(j=>j.Company)
  ).size;



  const totalLocations =
  new Set(
    jobs.map(j=>j.Location)
  ).size;







return (

<div

style={{

minHeight:"100vh",

background:
"linear-gradient(135deg,#eef2ff,#f8fafc)",

padding:"35px"

}}

>




{/* HEADER */}


<div

style={{

textAlign:"center",

marginBottom:"40px"

}}

>


<h1

style={{

fontSize:"45px",

fontWeight:"800",

color:"#111827"

}}

>

🚀 Job Market Analytics

</h1>



<p

style={{

fontSize:"18px",

color:"#64748b"

}}

>

AI powered insights from uploaded job dataset

</p>


</div>









{/* SUMMARY */}


<div

style={{

display:"grid",

gridTemplateColumns:
"repeat(auto-fit,minmax(250px,1fr))",

gap:"25px"

}}

>


<Card

title="Total Jobs"

value={totalJobs}

icon="💼"

color="#2563eb"

/>


<Card

title="Companies"

value={totalCompanies}

icon="🏢"

color="#16a34a"

/>



<Card

title="Locations"

value={totalLocations}

icon="📍"

color="#f59e0b"

/>



</div>









<br/><br/>







{/* CHART GRID */}


<div

style={{

display:"grid",

gridTemplateColumns:
"repeat(auto-fit,minmax(500px,1fr))",

gap:"30px"

}}

>





{/* COMPANY CHART */}



<ChartBox title="🏢 Jobs By Company">


<ResponsiveContainer

width="100%"

height={450}

>


<BarChart

data={companyData}

margin={{
bottom:100
}}

>



<CartesianGrid
strokeDasharray="3 3"
/>



<XAxis


dataKey="company"


angle={-45}


textAnchor="end"


interval={0}


/>



<YAxis/>


<Tooltip/>


<Bar

dataKey="jobs"

fill="#2563eb"

radius={[10,10,0,0]}

/>



</BarChart>


</ResponsiveContainer>



</ChartBox>









{/* LOCATION */}



<ChartBox title="📍 Jobs By Location">


<ResponsiveContainer

width="100%"

height={400}

>


<PieChart>


<Pie

data={locationData}

dataKey="value"

nameKey="name"

outerRadius={130}

label

>


{

locationData.map(
(entry,index)=>(


<Cell

key={index}

fill={
COLORS[index % COLORS.length]
}

/>


)

)

}



</Pie>


<Tooltip/>

</PieChart>


</ResponsiveContainer>


</ChartBox>







</div>








<br/>








{/* EXPERIENCE */}


<ChartBox title="📈 Experience Distribution">


<ResponsiveContainer

width="100%"

height={400}

>


<BarChart data={experienceData}>


<CartesianGrid
strokeDasharray="3 3"
/>



<XAxis

dataKey="experience"

/>



<YAxis/>


<Tooltip/>


<Bar

dataKey="jobs"

fill="#9333ea"

radius={[10,10,0,0]}

/>



</BarChart>


</ResponsiveContainer>


</ChartBox>









{/* BUTTONS */}



<div

style={{

display:"flex",

justifyContent:"space-between",

marginTop:"40px"

}}

>



<button

style={btn}

onClick={()=>navigate("/")}

>

← Previous

</button>




<button

style={btn}

onClick={()=>navigate("/resume")}

>

Resume Matcher →

</button>



</div>






</div>

);

};









// SUMMARY CARD


const Card=({

title,

value,

icon,

color

})=>(


<div

style={{

background:"white",

padding:"30px",

borderRadius:"25px",

boxShadow:
"0 15px 40px rgba(0,0,0,.08)",

borderLeft:
`8px solid ${color}`

}}

>


<h1>

{icon}

</h1>


<h2

style={{

fontSize:"40px",

margin:"10px 0"

}}

>

{value}

</h2>



<p

style={{

fontSize:"18px",

color:"#64748b"

}}

>

{title}

</p>


</div>


);









const ChartBox=({

title,

children

})=>(


<div

style={{

background:"white",

padding:"30px",

borderRadius:"25px",

boxShadow:
"0 15px 40px rgba(0,0,0,.08)"

}}

>


<h2

style={{

marginBottom:"20px",

color:"#111827"

}}

>

{title}

</h2>


{children}


</div>


);








const btn={


padding:"15px 35px",

border:"none",

borderRadius:"15px",

background:
"linear-gradient(135deg,#2563eb,#7c3aed)",

color:"white",

fontSize:"17px",

fontWeight:"700",

cursor:"pointer"


};





export default AnalyticsPage;