import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import * as pdfjsLib from "pdfjs-dist";
import axios from "axios";


pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();



const ResumePage = () => {

  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  const navigate = useNavigate();


  const [resumeFile, setResumeFile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [matchedJobs, setMatchedJobs] = useState([]);
  const [loading, setLoading] = useState(false);



  useEffect(() => {

    getJobs();

  }, []);



  const getJobs = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8000/jobs"
      );

      setJobs(response.data);

    }

    catch(error){

      console.log(error);

    }

  };






  const handleFetchJobs = async () => {


    if(!resumeFile){

      alert("Please upload resume");
      return;

    }



    if(jobs.length===0){

      alert("No Excel jobs found. Upload Excel first.");
      return;

    }



    setLoading(true);



    try{


      const arrayBuffer =
      await resumeFile.arrayBuffer();



      const pdf =
      await pdfjsLib.getDocument({
        data:arrayBuffer
      }).promise;




      let resumeText="";



      for(
        let pageNumber=1;
        pageNumber<=pdf.numPages;
        pageNumber++
      ){

        const page =
        await pdf.getPage(pageNumber);


        const textContent =
        await page.getTextContent();



        resumeText +=
        textContent.items
        .map(item=>item.str)
        .join(" ")
        + "\n";

      }





      const prompt = `

You are an ATS Resume Matching AI.

Resume:

${resumeText}


Jobs:

${JSON.stringify(jobs)}


Find best matching jobs.

Give score between 0-100.

Return ONLY JSON.


Format:

{
"matches":[
{
"company":"",
"role":"",
"location":"",
"score":90,
"matchingSkills":[],
"missingSkills":[],
"reason":""
}
]
}

Sort highest score first.

`;






const response =
await axios.post(

"https://api.groq.com/openai/v1/chat/completions",

{

model:"llama-3.3-70b-versatile",

messages:[
{
role:"user",
content:prompt
}
],


temperature:0.2,


response_format:{
type:"json_object"
}

},

{

headers:{

"Content-Type":"application/json",

Authorization:
`Bearer ${apiKey}` 

}

}

);




const result =
JSON.parse(
response.data.choices[0].message.content
);



setMatchedJobs(
result.matches
);



}

catch(error){

console.log(
error.response?.data || error.message
);

alert("Unable to match jobs");

}


setLoading(false);


};






return(


<div
style={{

minHeight:"100vh",

background:
"linear-gradient(135deg,#667eea,#764ba2)",

padding:"40px"

}}

>


<div

style={{

maxWidth:"1100px",

margin:"auto",

background:"#fff",

borderRadius:"20px",

padding:"35px",

boxShadow:
"0 20px 50px rgba(0,0,0,0.15)"

}}

>


<h1

style={{

textAlign:"center",

fontSize:"38px",

marginBottom:"10px",

color:"#333"

}}

>

AI Resume Job Matcher

</h1>



<p

style={{

textAlign:"center",

color:"#777",

marginBottom:"35px"

}}

>

Upload your resume and find jobs matching your skills

</p>






<div

style={{

display:"flex",

justifyContent:"center",

gap:"15px",

marginBottom:"30px"

}}

>


<input

type="file"

accept=".pdf"

onChange={
(e)=>
setResumeFile(e.target.files[0])
}


style={{

padding:"12px",

border:"2px dashed #667eea",

borderRadius:"10px",

width:"300px"

}}

/>



<button

onClick={handleFetchJobs}


style={{

background:
"linear-gradient(90deg,#667eea,#764ba2)",

color:"white",

border:"none",

padding:"12px 30px",

borderRadius:"10px",

fontSize:"16px",

cursor:"pointer"

}}

>


{

loading

?

"Analyzing Resume..."

:

"Find Matching Jobs"

}


</button>



</div>







{

matchedJobs.length>0 &&


<div>


<h2

style={{

fontSize:"28px",

marginBottom:"25px",

color:"#333"

}}

>

Recommended Jobs

</h2>





<div

style={{

display:"grid",

gridTemplateColumns:
"repeat(auto-fit,minmax(320px,1fr))",

gap:"25px"

}}

>



{

matchedJobs.map(

(job,index)=>(


<div

key={index}

style={{

background:"#fff",

borderRadius:"18px",

padding:"25px",

border:
"1px solid #eee",

boxShadow:
"0 10px 25px rgba(0,0,0,0.08)"

}}

>



<h2

style={{
color:"#667eea"
}}

>

{job.role}

</h2>



<h3>

🏢 {job.company}

</h3>




<p>

📍 {job.location}

</p>




<div

style={{

margin:"20px 0",

background:"#f1f5f9",

padding:"15px",

borderRadius:"12px",

textAlign:"center"

}}

>

<h2

style={{

color:"#16a34a"

}}

>

{job.score}% Match

</h2>


</div>






<p>

<b>
✅ Matching Skills
</b>

<br/>

{
job.matchingSkills?.join(", ")
}


</p>





<p>

<b>
❌ Missing Skills
</b>

<br/>

{
job.missingSkills?.join(", ")
}


</p>





<p>

<b>
💡 Why this match?
</b>

<br/>

{
job.reason
}


</p>



</div>


)

)



}



</div>


</div>


}





<div

style={{

display:"flex",

justifyContent:"space-between",

marginTop:"40px"

}}

>


<button

onClick={()=>navigate("/analytics")}

style={{

padding:"12px 30px",

borderRadius:"10px",

border:"none",

background:"#64748b",

color:"white",

cursor:"pointer"

}}

>

⬅ Previous

</button>




<button

onClick={()=>navigate("/dashboard")}

style={{

padding:"12px 30px",

borderRadius:"10px",

border:"none",

background:"#16a34a",

color:"white",

cursor:"pointer"

}}

>

Next ➡

</button>



</div>




</div>


</div>


);


};


export default ResumePage;