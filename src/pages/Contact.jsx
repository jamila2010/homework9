import { toast } from "react-hot-toast";
function Contact() {
  return (
    <div className="bg-[skyblue]/50 text-white p-1 flex flex-col gap-3 pb-6 ">
      <div className="bg-[url('https://images.unsplash.com/photo-1500964757637-c85e8a162699?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmVhdXRpZnVsJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D')]  w-full h-60 py-30 cursive cursor-pointer">
        <h1 className="italic text-white text-4xl text-center font-semibold cursive">
          Let's chat
        </h1>
      </div>

      <div className="container flex flex-col gap-5 justify-center items-center">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-medium text-center italic">
            Want to connect with us?{" "}
          </h2>
          <h3 className="text-xl font-bold text-center">
            Leave your feedback or give us a call — we are always excited to
            hear from you!
          </h3>
        </div>
        <div className="flex justify-between gap-10 ">
          <form className="flex flex-col gap-2 ">
            <label className="font-medium text-[18px] flex flex-col ">
              {" "}
              Name
              <input
                type="text"
                placeholder="Enter your name"
                className="border rounded px-2 py-1 ml-2 w-60"
              />
            </label>
            <label className="font-medium text-[18px] flex flex-col ">
              Surname
              <input
                type="text"
                placeholder="Enter your surname"
                className="border rounded px-2 py-1 ml-2 w-60"
              />
            </label>
            <label className="font-medium text-[18px] flex flex-col ">
              Date of birth
              <input
                type="date"
                placeholder="Enter your date of birth"
                className="border rounded px-2 py-1 w-60 ml-2"
              />
            </label>
            <label className="font-medium text-[18px] flex flex-col">
              Number
              <input
                type="number"
                placeholder="Enter your phone number"
                className="border rounded px-2 py-1 w-60 ml-2"
              />
            </label>
              <button className="mx-auto w-40 px-2 py-1.5 cursive border rounded text-[20px] font-medium cursor-pointer hover:bg-blue-300/50 active:scale-xl  " onClick={(e)=>{
            toast.success("Thanks!")
            e.target.reset()
           }}>Send</button>
          </form>
          <label className="font-medium text-[18px] flex flex-col">
            {" "}
            Leave your feedback here{" "}
            <textarea
              name=""
              id=""
              className="w-60 h-62 border rounded"
            ></textarea>
          </label>
        
        </div>
         
      </div>
    </div>
    // <div>
    //   <div className="container flex flex-col gap-5 justify-center items-center">
    //     <div className="flex flex-col gap-2">
    //       <h2 className="text-xl font-bold text-center ">
    //         Want to connect with us?{" "}
    //       </h2>
    //       <h3 className="text-xl font-bold text-center">
    //         Leave your feedback or give us a call — we are always excited to
    //         hear from you!
    //       </h3>
    //     </div>
    //     <div className="flex justify-between gap-10 ">
    //       <form className="flex flex-col gap-2 ">
    //         <label className="font-medium text-[18px] flex flex-col ">
    //           {" "}
    //           Name
    //           <input
    //             type="text"
    //             placeholder="Enter your name"
    //             className="border rounded px-2 py-1 ml-2 w-60"
    //           />
    //         </label>
    //         <label className="font-medium text-[18px] flex flex-col ">
    //           Surname
    //           <input
    //             type="text"
    //             placeholder="Enter your surname"
    //             className="border rounded px-2 py-1 ml-2 w-60"
    //           />
    //         </label>
    //         <label className="font-medium text-[18px] flex flex-col ">
    //           Date of birth
    //           <input
    //             type="date"
    //             placeholder="Enter your date of birth"
    //             className="border rounded px-2 py-1 w-60 ml-2"
    //           />
    //         </label>
    //         <label className="font-medium text-[18px] flex flex-col">
    //           Number
    //           <input
    //             type="number"
    //             placeholder="Enter your phone number"
    //             className="border rounded px-2 py-1 w-60 ml-2"
    //           />
    //         </label>
    //       </form>
    //       <label className="font-medium text-[18px] flex flex-col"> Leave your feedback here
    //         {" "}
    //         <textarea name="" id="" className="w-60 h-62 border rounded"></textarea>
    //       </label>
    //     </div>
    //   </div>
    // </div>
  );
}

export default Contact;
