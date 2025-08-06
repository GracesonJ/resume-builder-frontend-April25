import React from 'react'
import Divider from '@mui/material/Divider';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Edit from './Edit';
import { Link } from 'react-router-dom';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';


function Preview({ resumeData, EditID, setResumeData, isFinished }) {
  // console.log(deleteID);

  console.log(resumeData);
  const { skills, name, jobTitle, location, email, phoneNumber, github, linkedIn, portfolio, courseName, college, university, year, jobRole, company, companyLocation, duration, summary } = resumeData // destructure

  const downloadPDF = async () => {
    const input = document.getElementById("result") // to get the id
    const canvas = await html2canvas(input, { scale: 2 }) // convert the selected html to canvas (screenshot)
    const imgData = canvas.toDataURL("image/png") // convert canvas into image url

    // create pdf
    const pdf = new jsPDF("p", "mm", "a4")
    const pdfwidth = pdf.internal.pageSize.getWidth()
    const pdfHeigth = (canvas.height * pdfwidth) / canvas.width
    pdf.addImage(imgData, "png", 0, 0, pdfwidth, pdfHeigth)
    pdf.save("resume.pdf")
  }

  return (
    <>
      <div className="d-flex justify-content-end gap-3 mt-5" >

        {isFinished &&
          <div >
            <button onClick={downloadPDF} className='btn btn-primary me-3'><FaFileDownload /></button>
            <Edit EditID={EditID} setResumeData={setResumeData} />
          </div>
        }
        <Link to={'/history'}><button className='btn btn-primary'><FaHistory /></button></Link>
        <Link to={"/"}><button className='btn btn-primary'>Back</button></Link>
      </div>
      <div id='result' className="mx-5 my-3 shadow shadow-lg rounded-5 px-5 pb-5">
        <div className=''>
          <div className='text-center'>
            <h2 className='pt-3'>{name || "Your Name"}</h2>
            <span className='pt-2 text-primary'>{jobTitle || "Job Role"}</span>
          </div>
          <div className="text-center mt-2  ">
            <h6>{phoneNumber || "7994561523"} | {email || "youremail@gmail.com"} | {location || "Location"}</h6>
          </div>
          <div className="mt-2 text-center">
            <a className='me-3 ms-3' href={github} target='_blank'>GitHub</a> |
            <a className='me-3 ms-3' href={linkedIn} target='_blank'>LinkedIn</a> |
            <a className='me-3 ms-3' href={portfolio} target='_blank'>Portfolio</a>
          </div>
        </div>
        <div className='mt-3'>
          <Divider>Summary</Divider>
          <p style={{ textAlign: "justify" }}>{summary || "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea, natus architecto! Esse consequatur a ipsam neque? Possimus dolorem, praesentium hic soluta ullam debitis dolor. Voluptate tenetur corporis incidunt dolores perferendis?"}</p>
        </div>
        <div className='mt-3 text-center'>
          <Divider>Education</Divider>
          <h6 className='mt-2'>{courseName || "Course Name"}</h6>
          <h6>{college || "College"} | {university || "university"} | {year || "Passout Year"}</h6>
        </div>
        <div className='mt-3 text-center'>
          <Divider>Professional Experience</Divider>
          <h6 className='mt-2'>{jobRole || "Job Role"}</h6>
          <h6>{company || "Company"} | {companyLocation || "Location"} | {duration || "Duration"}</h6>
        </div>
        <div className='mt-3 text-center'>
          <Divider>Skills</Divider>
          <div className=" m-2">
            {
              skills?.map((item) => (
                <button className='btn btn-primary me-3 mt-3'>{item}</button>
              ))
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default Preview