import { useState } from "react";
import { Navbar } from "../component/NavBar";
import { FooterPage } from "../component/Footer2";

const Contacts = () => {
  const [fullName, setFullName] = useState("");
  const [pilotLicenseNumber, setPilotLicenseNumber] = useState("");
  const [totalFlightHours, setTotalFlightHours] = useState("");
  const [primaryAircraftType, setPrimaryAircraftType] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("");
  const [ContactNumber, setContactNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  return (
    <main>
      <Navbar />.
      <h1 className="text-4xl bg-gray-400 font-bold text-green-400 animate-bounce text hover:to-blue-500">
        PILOT INFO FORM
      </h1>
      <div className="flex items-center justify-center w- h-160 bg-[url('./phonebg.jpg')] gap-10">
        <form className="border rounded-2xl  grid h-140 w-100 text-left p-5 bg-[url('./pi.jpg')] bg-full">
          <label htmlFor="name">Full Name:</label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Enter your name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="border"
          />
          <label htmlFor="">Pilot License Number:</label>
          <input
            type="number"
            name="license"
            id="license"
            placeholder="Enter license numaber"
            value={pilotLicenseNumber}
              onChange={(e) => setPilotLicenseNumber(e.target.value)}
            className="border"
          />
          <label htmlFor="">Total Flight Hours:</label>
          <input
            type="text"
            name="hours"
            id="hours"
            placeholder="0"
            value={totalFlightHours}
              onChange={(e) => setTotalFlightHours(e.target.value)}
            className="border"
          />
          <label htmlFor="">Primary Aircraft Type:</label>
          <input
            type=" text"
            name="type"
            id="type"
            placeholder="type of aircraft"
            value={primaryAircraftType}
              onChange={(e) => setPrimaryAircraftType(e.target.value)}
            className="border"
          />
          <label htmlFor="">Years of Experience:</label>
          <input type="text" name="year" id="experience" value={yearsOfExperience}   onChange={(e) => setYearsOfExperience(e.target.value)} className="border" />
          <label htmlFor="">Contact Number:</label>
          <input
            type="tel"
            name="contact"
            id="contact"
            placeholder="e.g. 0599630620"
            value={ContactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
            className="border"
          />
          <label htmlFor="">Email Address:</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="example@gmail.com"
            value={emailAddress}
              onChange={(e) => setEmailAddress(e.target.value)}
            className="border"
          />
          <label htmlFor="">Additional Notes:</label>
          <textarea
            name=""
            id=""
            rows={10}
            cols={20}
            value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
            className="border"
          ></textarea>
          <button className="mt-4">Submit</button>
        </form>

        <fieldset className="border w-50 h-130 rounded-2xl bg-blue-300">
          <legend className="text-black font-semibold">Preview Profile</legend>

          <table className="border w-100 p-4 text-left m-10 h-100" >
            <tbody className="divide-y">
            <tr>
              <th>Pilot Name</th>
              <th>{fullName}</th>
            </tr>

            <tr>
              <th>Pilot License Number</th>
              <th>{pilotLicenseNumber}</th>
            </tr>

            <tr>
              <th>Total Flight Hours</th>
              <th>{totalFlightHours}</th>
            </tr>

            <tr>
              <th>Primary Aircraft Type</th>
              <th>{primaryAircraftType}</th>
            </tr>

            <tr>
              <th>Years Of Experience</th>
              <th>{yearsOfExperience}</th>
            </tr>

            <tr>
              <th>Contact Number</th>
              <th>{ContactNumber}</th>
            </tr>

            <tr>
              <th>Email Address</th>
              <th>{emailAddress}</th>
            </tr>

            <tr>
              <th>Additional Notes</th>
              <th>{additionalNotes}</th>
            </tr>
            </tbody>
          </table>
        </fieldset>
      </div>
      <FooterPage />
    </main>
  );
};
export default Contacts;
