// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const UploadPage = () => {
//   const [file, setFile] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();

//   const handleUpload = async () => {
//     if (!file) {
//       alert("Please select an Excel file.");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       setLoading(true);

//       await axios.post(
//         "http://localhost:8000/upload",
//         formData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       // After successful upload go to Analytics page
//       navigate("/analytics");

//     } catch (err) {
//       console.log(err);
//       alert("Upload Failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         height: "100vh",
//         flexDirection: "column",
//         gap: "20px",
//       }}
//     >
//       <h1>Upload Excel Dataset</h1>

//       <input
//         type="file"
//         accept=".xlsx,.xls"
//         onChange={(e) => setFile(e.target.files[0])}
//       />

//       <button
//         onClick={handleUpload}
//         disabled={loading}
//       >
//         {loading ? "Uploading..." : "Upload"}
//       </button>
//     </div>
//   );
// };

// export default UploadPage;













import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const UploadPage = () => {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();


  const handleUpload = async () => {

    if (!file) {
      alert("Please select an Excel file.");
      return;
    }


    const formData = new FormData();

    formData.append("file", file);


    try {

      setLoading(true);


      await axios.post(
        "http://localhost:8000/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );


      navigate("/analytics");


    } catch (err) {

      console.log(err);

      alert("Upload Failed");

    } finally {

      setLoading(false);

    }

  };



  return (

    <div
      style={{

        minHeight: "100vh",

        background:
          "linear-gradient(135deg,#0f172a,#1d4ed8,#7c3aed)",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        padding: "30px"

      }}
    >



      <div

        style={{

          width: "1150px",

          display: "grid",

          gridTemplateColumns: "1fr 430px",

          gap: "60px",

          alignItems: "center"

        }}

      >




        {/* LEFT SIDE */}



        <div

          style={{

            color: "white"

          }}

        >



          <div

            style={{

              display: "inline-flex",

              alignItems: "center",

              gap: "10px",

              background: "rgba(255,255,255,0.15)",

              padding: "10px 18px",

              borderRadius: "30px"

            }}

          >

            🚀 AI Powered Platform

          </div>





          <h1

            style={{

              fontSize: "58px",

              lineHeight: "1.15",

              fontWeight: "800",

              marginTop: "25px"

            }}

          >

            Job Market

            <br />

            Analyzer

          </h1>




          <p

            style={{

              fontSize: "20px",

              color: "#dbeafe",

              lineHeight: "1.6",

              maxWidth: "550px"

            }}

          >

            Analyze thousands of job opportunities,
            understand market trends and find the
            perfect career opportunities using AI.

          </p>





          <div

            style={{

              marginTop: "40px",

              display: "flex",

              flexDirection: "column",

              gap: "18px"

            }}

          >




            <InfoCard

              icon="📊"

              title="Job Analytics"

              text="Explore companies, locations and experience trends."

            />



            <InfoCard

              icon="🤖"

              title="AI Resume Matching"

              text="Match candidate skills with suitable jobs."

            />



            <InfoCard

              icon="📈"

              title="Smart Insights"

              text="Get valuable information from job market data."

            />



          </div>



        </div>








        {/* UPLOAD CARD */}



        <div

          style={{

            background: "white",

            borderRadius: "30px",

            padding: "40px",

            boxShadow:
              "0 25px 70px rgba(0,0,0,0.35)"

          }}

        >




          <div

            style={{

              textAlign: "center"

            }}

          >


            <div

              style={{

                fontSize: "60px"

              }}

            >

              📂

            </div>



            <h2

              style={{

                fontSize: "30px",

                color: "#111827"

              }}

            >

              Upload Dataset

            </h2>



            <p

              style={{

                color: "#64748b"

              }}

            >

              Upload Excel file to start analysis

            </p>



          </div>







          <label

            style={{

              marginTop: "30px",

              height: "200px",

              border: "3px dashed #6366f1",

              borderRadius: "20px",

              display: "flex",

              justifyContent: "center",

              alignItems: "center",

              flexDirection: "column",

              cursor: "pointer",

              background: "#f8fafc"

            }}

          >



            <div

              style={{

                fontSize: "50px"

              }}

            >

              📄

            </div>




            <p

              style={{

                fontWeight: "600",

                color: "#334155",

                textAlign: "center",

                padding: "0 20px"

              }}

            >

              {

                file

                  ?

                  file.name

                  :

                  "Click here to upload Excel (.xlsx)"

              }


            </p>





            <input

              type="file"

              accept=".xlsx,.xls"

              onChange={(e) =>
                setFile(
                  e.target.files[0]
                )
              }

              style={{

                display: "none"

              }}

            />


          </label>








          <button

            onClick={handleUpload}

            disabled={loading}

            style={{

              width: "100%",

              marginTop: "30px",

              padding: "16px",

              border: "none",

              borderRadius: "15px",

              background:
                "linear-gradient(135deg,#2563eb,#7c3aed)",

              color: "white",

              fontSize: "18px",

              fontWeight: "700",

              cursor: "pointer",

              boxShadow:
                "0 12px 30px rgba(79,70,229,.4)"

            }}

          >

            {

              loading

                ?

                "Uploading..."

                :

                "Analyze Jobs →"

            }


          </button>




        </div>





      </div>



    </div>

  );

};





const InfoCard = ({
  icon,
  title,
  text
}) => {


  return (

    <div

      style={{

        display: "flex",

        gap: "18px",

        alignItems: "center",

        background: "rgba(255,255,255,0.12)",

        padding: "18px",

        borderRadius: "18px",

        backdropFilter: "blur(10px)"

      }}

    >


      <div

        style={{

          fontSize: "35px"

        }}

      >

        {icon}

      </div>



      <div>

        <h3

          style={{

            margin: "0",

            fontSize: "20px"

          }}

        >

          {title}

        </h3>


        <p

          style={{

            margin: "5px 0 0",

            color: "#dbeafe"

          }}

        >

          {text}

        </p>


      </div>



    </div>


  );


};



export default UploadPage;