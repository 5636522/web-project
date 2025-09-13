import { Link } from "react-router-dom";

const DevOps = () => {
  return (
    <main className="bg-red-200 h-520 justify-center alin-center w-full text-black">
      <div className=" flex gap-5 text-left  border border-gray-200 border-fit justify-center ml-100 w-150">
       <img src="./url_image/logo.png" alt="logo" className="h-30" /> <h1 className="mr-55"> |JOMACS</h1>
      </div>

      <div className="w-150 bg-white text-left border border-white justify-center ml-100 mt-3 rounded-2xl ">
        <h1 className="">DevOps Engineering Training Registration</h1>
        <p>Welcome to our DevOps Engineering training program! This program is designed to provide you with the skills and knowledge you need to become a successful DevOps Engineer. DevOps is a rapidly growing field that combines software development and IT operations, and is essential for organizations looking to improve their efficiency and agility.

          Through a combination of lectures, hands-on exercises, and real-world projects, our experienced instructors will guide you through the key concepts and practices of DevOps and Cloud Computing. You'll learn about agile methodologies, continuous delivery and deployment, infrastructure automation, and more.

          Whether you are a software developer, IT professional, or simply looking to break into the tech industry, this program will provide you with the skills and knowledge you need to succeed. We look forward to helping you on your journey to becoming a DevOps Engineer!</p>
       
      <hr className="text-gray-300 mt-5 pl-100"/>
      <ul className="text-left ">
      <label htmlFor="" className="">wuniliseidu@gmail.com Switch accounts</label>

      </ul>
      <hr className="text-gray-300 mt-5"/>
    <label htmlFor="" className="text-red-500">* Indicates required question</label>
      </div>

      <div className="border border-fit bg-white text-left grid h-35 border-white w-150 mt-5 ml-100 rounded-2xl" >
        <label htmlFor="" className="ml-3">Email*</label>
        <input type="checkbox" className="h-3 mr-140"/><p className="ml-3">Record wuniliseidu@gmail.com as the email to be included with my response</p>
      </div>

      <div className="border border-fit bg-white w-150 mt-5 ml-100 text-left grid h-35 border-white rounded-2xl ">
        <label htmlFor="" className="ml-3">Full Name (First and last names only. First name before last name)*</label>
        <input type="text" placeholder="your answer"  className="ml-3"/>
      </div>

      <div className="border border-fit bg-white w-150 mt-5 ml-100 text-left grid h-35 border-white rounded-2xl">
        <label htmlFor="" className="ml-3">Email Address*</label>
        <input type="emali"  placeholder="your answer" className="ml-3"/>
      </div>

      <div className="border border-fit bg-white w-150 mt-5 ml-100 text-left grid h-35 border-white rounded-2xl">
        <label htmlFor="" className="ml-3">Phone Number*</label>
        <input type="number" placeholder="your answer" className="ml-3"/>
      </div>

      <div className="border border-fit bg-white w-150 mt-5 ml-100 text-left grid h-35 border-white rounded-2xl">
        <label htmlFor="" className="ml-3">Country of Residence*</label>
        <input type="text" className="ml-3"/>
      </div>

      <div className="grid bg-white w-150 mt-5 text-left  h-55 ml-100 rounded-2xl border-white ">
        <label htmlFor="" className="ml-15">What's your highest level of education?*</label>

        <ul className="flex ml-5">
          <input type="radio" className="" /><label htmlFor="radio" className="ml-3">High School</label>
        </ul>

        <ul className="flex ml-5">
          <input type="radio" className=""/><label htmlFor="radio" className="ml-3">Diploma (2 or 3 years post secondary education)</label>
        </ul>

        <ul className="flex ml-5">
          <input type="radio" className=""/><label htmlFor="radio" className="ml-3">First Degree (or equivalent)</label>
        </ul>

        <ul className="flex ml-5">
          <input type="radio" className=""/><label htmlFor="radio" className="ml-3">Masters (or equivalent)</label>
        </ul>

        <ul className="flex ml-5">
          <input type="radio" className=""/><label htmlFor="radio" className="ml-3">PhD</label>
        </ul>
        
      </div>


      <div className="bg-white w-150 mt-5 grid text-left  ml-100 rounded-2xl">
        <p className="ml-5">Kindly note that the training program has a full cost of GHS5000 for Ghanaian residents or NGN500k for 
          Nigerians or CA$650 for Canadians or US$500 for international participants, and payment must be made prior to the 
          program start date. By clicking "Yes" below, you 
          indicate your acceptance of the terms and conditions outlined in the training program.
          </p>

          <ul className=" flex ml-5">
          <input type="radio" value="Yes" className=""/> <label htmlFor="" className="mr-140">Yes</label>
          </ul>

          <ul className="flex ml-5">
          <input type="radio" value="No"    className=""/> <label htmlFor="" className="mr-140">No</label>
          </ul>
          
      </div>


      <div className="flex gap-100 mt-5 ml-100">
      <button type="submit">submit</button>
      <label htmlFor="" className="bg-grar-100 text-red-600">Clear form</label>
      </div>


      <footer>
        <h5>Never submit passwords through Google Forms.</h5>
        <h5>This form was created inside JOMACS Tech Academy</h5> <Link tO=""> - Contact form owner</Link>
        <h5>Does this form look suspicious?</h5> <Link>Report</Link>

        <Link to="">Google Forms</Link>


      </footer>

    </main>
    
  );
};

export default DevOps