export function Contact() {
  return (
    <>
      <div className="bg-red-300 p-8 rounded-2xl">
        <img src="./" alt="" />
        <h1 className="p-1 text-red-600">Contact Form</h1>
        <h4 className="p-4 text-red-600">collect contact information</h4>


        <div className="w-100 grid gap-4 flex-center ">
          <div className="border h-30 grid p-1 gap-2 bg-amber-50">
            <label className="bg-amber-950 h-10 w-fullborder" htmlFor="">
              1. Name
            </label>
            <input  type="text" placeholder=" Name" className="bg-amber-50 text-black" /><hr />
            <label htmlFor="" className="border w-16 bg-gray-300 rounded-2xl">Required</label>
        
          </div>


          <div className="border h-30 grid">
            <label htmlFor=""className="bg-amber-950">2.Student ID</label>
            <input type="text" placeholder=" Enter your ID" className="border text-black bg-amber-50"/>
          </div>

          <div className="border h-30 grid">
            <label htmlFor="" className="bg-amber-950">3. Index Nember</label>
            <input type="number" placeholder=" index number" className="border text-black bg-amber-50"/>
          </div>

          <div className="border h-30 grid">
            <label htmlFor="" className="bg-amber-950">4.Unregistered couse</label>
            <input type="text" placeholder=" couse" className="border bg-amber-50 text-black"/>
          </div>
  

          <button className="w-30 h-9 text-amber-950 bg-amber-50">Clear form</button>
        </div>
      </div>
    </>
  );
}
