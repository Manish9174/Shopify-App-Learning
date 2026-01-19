import { authenticate } from "../shopify.server";
import { useState } from "react";

export const loader = async ({ request }) => {

  await authenticate.admin(request);
  
  return null;

};

export const action  = async ({ request }) => {
 const { admin } = await authenticate.admin(request);
 
}

export default function ms() {

  const [headtxt, headstate] = useState("Notification");
  const [inputtxt, inputset] = useState("");
    const check =()=>{      
      //alert();
      headstate(inputtxt);


  }


    return(

        <div>         

            <>

</>
<h1>{headtxt}</h1>
<input type="text" placeholder="Enter field name" value={inputtxt} onChange={(nn)=> inputset(nn.target.value)}/>
<br></br>



<s-button onClick={()=>check()}>Save Field</s-button>

        </div>

        

    )

}