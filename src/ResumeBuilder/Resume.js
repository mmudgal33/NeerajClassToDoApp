import { Component } from "react";
//import "../App.css";   // file in outer folder
//import "./Resume.css";



class Resume extends Component {
      render() {
            const { values } = this.props;
            return (

                  <div class="col-lg-12 mx-auto">
                        <br /><br />
                        <div class="row text-center">
                              <div class="col-lg-10">
                                    <h1><b>{values.name}</b></h1>
                                    <div className="row col-lg-10 mx-auto">
                                          <div class="col-lg-6">
                                                <p class="lead email"><strong>Email:</strong> {values.email}</p>
                                                <p class="lead"><strong>Contact:</strong> (+91){values.phone}</p>
                                          </div>
                                          <div class="col-lg-6">
                                                <p class="lead"><strong>LinkedIn:</strong> {values.linkedin}</p>
                                                <p class="lead"><strong>Github:</strong> {values.github}</p>
                                          </div>

                                    </div>


                              </div>
                        </div>

                        <hr />
                        <div class="col-lg-10 mx-auto bg-light">
                              <h3><b>Skills</b></h3>
                        </div>
                        <div class="col-lg-10 row mx-auto">
                              <p class="lead"> {values.skills}</p>
                        </div>


                        <div class="col-lg-10 mx-auto bg-light">
                              <h3><b>Experience</b></h3>
                        </div>
                        <div class="col-lg-10 mx-auto">
                              <p class="lead"><b>{values.exp1_org}, {values.exp1_pos}</b> ({values.exp1_dur})</p>
                              <p class="mt-0">{values.exp1_desc}</p>
                        </div>
                        <div class="col-lg-10 mx-auto">
                              <p class="lead"><b>{values.exp2_org}, {values.exp2_pos}</b> ({values.exp2_dur})</p>
                              <p class="mt-0">{values.exp2_desc}</p>
                        </div>


                        <div class="col-lg-10 mx-auto bg-light">
                              <h3><b>Projects</b></h3>
                        </div>
                        <div class="col-lg-10 mx-auto">
                              <p class="lead"><b>{values.proj1_title}</b>({values.proj1_link})</p>
                              <p class="mt-0">{values.proj1_desc}</p>
                        </div>
                        <div class="col-lg-10 mx-auto">
                              <p class="lead"><b>{values.proj2_title}</b> ({values.proj2_link})</p>
                              <p class="mt-0">{values.proj2_desc}</p>
                        </div>


                        <div class="col-lg-10 mx-auto bg-light">
                              <h3><b>Education</b></h3>
                        </div>
                        <div class="col-lg-10 mx-auto">
                              <p class="lead"><b>{values.edu1_school}</b> ({values.edu1_qualification}, {values.edu1_year})</p>
                              <p class="mt-0">{values.edu1_desc}</p>
                        </div>
                        <div class="col-lg-10 mx-auto">
                              <p class="lead"><b>{values.edu2_school}</b> ({values.edu2_qualification}, {values.edu2_year})</p>
                              <p class="mt-0">{values.edu2_desc}</p>
                        </div>

                        <div class="col-lg-10 mx-auto bg-light">
                              <h3><b>Extra-Curriculars/Activities</b></h3>
                        </div>
                        <div class="col-lg-10 mx-auto">
                              <ul>
                                    <li><p class="lead"><b>Languages: </b>{values.extra_1} </p></li>
                                    <li><p class="lead"><b>Hobbies: </b>{values.extra_2} </p></li>
                                    <li><p class="lead">{values.extra_3} </p></li>
                                    <li><p class="lead">{values.extra_4} </p></li>
                                    <li><p class="lead">{values.extra_5} </p></li>
                              </ul>

                        </div>
                  </div>


                  // <div><h1>{values.name}</h1></div>
            );
      }
}




export default Resume;

















{/* module.exports = ({ name, email, phone, linkedin, github, skills, exp1_org, exp1_pos, exp1_desc, exp1_dur, exp2_org, exp2_pos, exp2_desc, exp2_dur,
    proj1_title, proj1_link, proj1_desc,
    proj2_title, proj2_link, proj2_desc,
    edu1_school, edu1_year, edu1_qualification,
    edu1_desc, edu2_school, edu2_year, edu2_qualification, edu2_desc,
    extra_1, extra_2, extra_3, extra_4, extra_5 }) => {
    return `
      <!doctype html>
      <html>
          <head>
              <!-- Font Awesome -->
              <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.7.0/css/all.css">
              <!-- Bootstrap core CSS -->
              <link href="https://cdnjs.cloudflare.com/ajax/libs/twitter-bootstrap/4.3.1/css/bootstrap.min.css" rel="stylesheet">
              <!-- Material Design Bootstrap -->
              <link href="https://cdnjs.cloudflare.com/ajax/libs/mdbootstrap/4.7.5/css/mdb.min.css" rel="stylesheet">
  
              <style>
                html{
                    zoom: 0.55;
                }    
                .rule{
                  border-bottom: 1px solid black;
                  width:80%;
                }
                .mobile{
                  margin-top:-10px;
                }
                .email{
                  margin-bottom: 0;    
                }
                body{
                  font-family: 'Garamond';
                }
              </style>
          
          </head>
          <body>
  
          <div class="col-lg-8 mx-auto">
          <br/><br/>
          <div class="row text-center">
              <div class="col-lg-6">
                  <h1><b>${name}</b></h1>
                  <p class="lead email"><strong>Email:</strong> ${email}</p>
                  <p class="lead"><strong>Contact:</strong> (+91)${phone}</p>
                  <p class="lead"><strong>LinkedIn:</strong> ${linkedin}</p>
                  <p class="lead"><strong>Github:</strong> ${github}</p>
              </div>    
          </div>
        
          <hr/>
          <div class="col-lg-8 mx-auto bg-light">
                <h3><b>Skills</b></h3>
          </div>
          <div class="col-lg-8 row mx-auto">
              <p class="lead"> ${skills}</p>
          </div>
  
          
          <div class="col-lg-8 mx-auto bg-light">
                <h3><b>Experience</b></h3>
          </div>
          <div class="col-lg-8 mx-auto">
                <p class="lead"><b>${exp1_org}, ${exp1_pos}</b> (${exp1_dur})</p>
                <p class="mt-0">${exp1_desc}</p>
          </div>
          <div class="col-lg-8 mx-auto">
                <p class="lead"><b>${exp2_org}, ${exp2_pos}</b> (${exp2_dur})</p>
                <p class="mt-0">${exp2_desc}</p>
          </div>
  
          
          <div class="col-lg-8 mx-auto bg-light">
                <h3><b>Projects</b></h3>
          </div>
          <div class="col-lg-8 mx-auto">
                <p class="lead"><b>${proj1_title}</b>(${proj1_link})</p>
                <p class="mt-0">${proj1_desc}</p>
          </div>
          <div class="col-lg-8 mx-auto">
                <p class="lead"><b>${proj2_title}</b> (${proj2_link})</p>
                <p class="mt-0">${proj2_desc}</p>
          </div>
  
  
          <div class="col-lg-8 mx-auto bg-light">
                <h3><b>Education</b></h3>
          </div>
          <div class="col-lg-8 mx-auto">
                <p class="lead"><b>${edu1_school}</b> (${edu1_qualification}, ${edu1_year})</p>
                <p class="mt-0">${edu1_desc}</p>
          </div>
          <div class="col-lg-8 mx-auto">
                <p class="lead"><b>${edu2_school}</b> (${edu2_qualification}, ${edu2_year})</p>
                <p class="mt-0">${edu2_desc}</p>
          </div>
  
          <div class="col-lg-8 mx-auto bg-light">
                <h3><b>Extra-Curriculars/Activities</b></h3>
          </div>
          <div class="col-lg-8 mx-auto">
                <ul>
                  <li><p class="lead"><b>Languages: </b>${extra_1} </p></li>
                  <li><p class="lead"><b>Hobbies: </b>${extra_2} </p></li>
                  <li><p class="lead">${extra_3} </p></li>
                  <li><p class="lead">${extra_4} </p></li>
                  <li><p class="lead">${extra_5} </p></li>
                </ul>
                
          </div>
          
              <!-- JQuery -->
              <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.3.1/jquery.min.js"></script>
              <!-- Bootstrap tooltips -->
              <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/popper.js/1.14.4/umd/popper.min.js"></script>
              <!-- Bootstrap core JavaScript -->
              <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/twitter-bootstrap/4.3.1/js/bootstrap.min.js"></script>
              <!-- MDB core JavaScript -->
              <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/mdbootstrap/4.7.5/js/mdb.min.js"></script>
          </body>
      </html> 
    `;
  } */}