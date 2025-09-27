let jumbotron = document.querySelector('.jumbotrons');


const switchTo = (type) => {


  document.querySelector('.emp').classList.add("disNone");
  document.querySelector('.scl').classList.remove("disNone");

  jumbotron.innerHTML = `
        <h1 class="display-4"><i class="fas fa-graduation-cap"></i> Hi, There</h1>
            <p class="lead">You can just simply fill out this form and download your genrated I-card</p>
            <hr class="my-4">
            
            <form class="mx-auto" style="max-width: 600px;">

                <div class="form-group">
               <label for="ImgUpload">Logo</label>
               <input type="file" accept="image/*" class="form-control" placeholder="Upload Logo"  id="Logo">
                </div>
                <div class="form-group">
               <label for="ImgUpload">Intern's Image</label>
               <input type="file" accept="image/*" class="form-control" placeholder="Upload your Image"  id="ImgUpload">
               
                </div>
                <div class="form-group">
               <label for="ImgUpload">Advocate's Image</label>
               <input type="file" accept="image/*" class="form-control" placeholder="Upload Advocate Image"  id="ImgUpload2">
               
                </div>
                <div class="form-group">
                    <input type="text" class="form-control" placeholder="Advocate Enrollment no." id="name">
                </div>
                <div class="form-group">
                    <input type="text" class="form-control" placeholder="Intern's name" id="Lname">
                </div>
                <div class="form-group">
                    <input type="text" class="form-control" placeholder="Advocate's name" id="Aname">
                </div>
                <div class="form-group">
                    <input type="text" class="form-control" placeholder="Advocate Chamber/Seat No." id="rollNo">
                </div>
                <div class="form-group">
                    <input type="text" class="form-control" placeholder="Intern's College (Short Form[Abbreviated]) ,(Course Pursuing)" id="sno">
                </div>

                <div class="form-group">
               <label for="ImgUpload">Image of Advocate Signature</label>
               <input type="file" accept="image/*" class="form-control" placeholder="Signature of Advocate"  id="school">
                </div>
                <div class="form-group">
               <label for="ImgUpload">Image of Intern's Signature</label>
               <input type="file" accept="image/*" class="form-control" placeholder="Signature of Advocate"  id="Lsign">
                </div>
                

                <button type="button"  class="btn btn-primary" onclick="printScard();">Download</button>
            </form>
        `;

}
switchTo('student');

const printScard = () => {
  const rollNo = document.querySelector('#rollNo').value;
  const Sno = document.querySelector('#sno').value;
  const name = document.querySelector('#name').value;
  const Lname = document.querySelector('#Lname').value;
  const Aname = document.querySelector('#Aname').value;

  // File inputs
  const school = document.querySelector('#school');
  const Logo = document.querySelector('#Logo');
  const Lsign = document.querySelector('#Lsign');
  const imgInput = document.querySelector('#ImgUpload');
  const imgInput2 = document.querySelector('#ImgUpload2');

  // Object URLs
  const imageurl = school.files[0] ? URL.createObjectURL(school.files[0]) : "";
  const sym = Logo.files[0] ? URL.createObjectURL(Logo.files[0]) : "";
  const Lawsign = Lsign.files[0] ? URL.createObjectURL(Lsign.files[0]) : "";
  const imageUrl = imgInput.files[0] ? URL.createObjectURL(imgInput.files[0]) : "";
  const imageUrl2 = imgInput2.files[0] ? URL.createObjectURL(imgInput2.files[0]) : "";
const scl = document.querySelector('.scl');
  // Card markup
   jumbotron.innerHTML = `
    <div class="card">
      <!-- Header with logo -->
      <div class="header-row">
        <img class="logo" src="${sym}" alt="Logo" height="100" width="100" style="border-radius: 50%;">
        <div class="header-text">
          <div class="title">INTERN's CARD</div>
          <div class="subtitle">(Statutory Body Under Advocates Act, 1961)</div>
          <b>Provisional Identity Card</b><br>
        </div>
      </div>
      <br>

      <!-- Main table -->
      <table border="1" width="100%" style="border-collapse: collapse; text-align: center;">
        <tr>
          <td width="25%">
            <img src="${imageUrl}" height="100" width="120" alt="Lawyer Photo"/>
            <p>Intern's Image</p>
          </td>
          <td width="50%">
            College & Course: <span class="highlight">${Sno}</span><br>
            Chamber,Seat No.: <span class="highlight">${rollNo}</span><br>
            Advocate's Name: <span class="highlight">${Aname}</span><br>
            Intern's Name: <span class="highlight">${Lname}</span><br>
            
            Advocate's Enrol. No.: <span class="highlight">${name}</span>
          </td>
          <td width="25%">
             
            <img src="${imageUrl2}" height="100" width="120" alt="Advocate's Photo"/>
            <p>Advocate's Image</p>
          </td>
        </tr>
      </table>

      <!-- Signatures -->
      <table style="text-align:center; width:100%;">
        <tr>
          <td>
            <img src="${imageurl}" height="60" width="130" alt="Signature of Intern"/><br>
            ${Lname}'s Sign
          </td>
          <td>
            <img src="${Lawsign}" height="60" width="130" alt="Signature of Advocate"/><br>
            Advocate's Sign
          </td>
        </tr>
      </table>
    </div>
  `;
// let a=jumbotron.innerHTML;
//   scl.innerHTML = a;

};

