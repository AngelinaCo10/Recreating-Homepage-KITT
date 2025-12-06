/*----------------------------------------------------
//Get the variables from CSS
------------------------------------------------------*/
const css_variables=document.querySelector(":root")
const css_variables_computed=getComputedStyle(css_variables);

/*----------------------------------------------------
//Draw boxes on the background
------------------------------------------------------*/
//Reference the Canvas element and set the context to 2D
const canvas_element=document.querySelector("canvas")
const canvas_context=canvas_element.getContext("2d")
//Setup the canvas context to draw linewWidth 2 size light blue boxes
const size_boxes=parseInt(css_variables_computed.getPropertyValue("--size-background-boxes"))
canvas_context.lineWidth=2
canvas_context.strokeStyle=css_variables_computed.getPropertyValue("--background-color")
//Draw the boxes (lines vertical and then horizontal)
for(let x=0;x<=3000;x+=size_boxes){
    canvas_context.moveTo(x,0)
    canvas_context.lineTo(x,2000)
}
for(let y=0;y<=2000;y+=size_boxes){
    canvas_context.moveTo(0,y)
    canvas_context.lineTo(3000,y)
}
//after setting the lines, we need to stroke the lines to become visible
canvas_context.stroke()

/*----------------------------------------------------
Movement of K.I.T.T. and our mouse replacement on mouse position
------------------------------------------------------*/
//References to the elements we need
const kitt_element=document.querySelector("#kitt")
const mouse_element=document.querySelector("#mouse")
//Every time the mouse moves on the body element (whole website) we need to update properties
document.body.addEventListener("mousemove",(mouse_event)=>{
    // Seeing if the element the mouse hovers over is of the type A (anchor)
    if(mouse_event.target.nodeName=="A"){
        //Activate our mouse replacement
        mouse_element.classList.add("active");
        //If there is a linked video section slide it in and play the video
        if(mouse_event.target.dataset["link"]!=undefined){
            const videocontainer_element=document.querySelector("#videos>section[data-link="+mouse_event.target.dataset["link"]+"]")
            videocontainer_element.classList.add("active")
            videocontainer_element.querySelector("video").play()
        }

    } else {
        const active_video=document.querySelector("#videos>section.active")
        if(active_video){
            active_video.classList.remove("active")            
            active_video.querySelector("video").pause()
            //Reset the time of the video after pausing it
            active_video.querySelector("video").currentTime=0
        }
        mouse_element.classList.remove("active");

    }

    //Determine the X and Y of the mouse
    const location_mouse=[mouse_event.clientX,mouse_event.clientY]
    //Translating the X position of the mouse into the offset for K.I.T.T. from the center of the viewport
    const starting_position_car=location_mouse[0]-(window.innerWidth/2)
    //Set location of mouse replacement    
    mouse_element.style.setProperty("--mouse-x",location_mouse[0]+"px")
    mouse_element.style.setProperty("--mouse-y",location_mouse[1]+"px")
    //Set the location of K.I.T.T.
    kitt_element.style.setProperty("--location-kitt",(starting_position_car*-0.4)+"px")
    //Set the rotation of K.I.T.T.
    kitt_element.style.setProperty("--rotation-kitt",(starting_position_car*-0.008)+"deg")
    //Set the wheel size of K.I.T.T.
    kitt_element.style.setProperty("--wheel-size",(Math.abs(starting_position_car*0.02)+75)+"px")
    //Set the wheel offset of K.I.T.T.
    kitt_element.style.setProperty("--wheel-offset",(starting_position_car*-0.02)+"px")
})