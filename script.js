function searchPlace(){

let value=document.getElementById("searchInput").value.toLowerCase();

let results=document.getElementById("results");

results.innerHTML="";

if(value=="beach"){

results.innerHTML=`

<div class="card">

<img src="images/beach1.jpg">

<h3>Maldives Beach</h3>

<p>Crystal clear water and white sand.</p>

</div>

<div class="card">

<img src="images/beach2.jpg">

<h3>Goa Beach</h3>

<p>India's most famous beach destination.</p>

</div>

`;

}

else if(value=="temple"){

results.innerHTML=`

<div class="card">

<img src="images/temple1.jpg">

<h3>Golden Temple</h3>

<p>Located in Amritsar.</p>

</div>

<div class="card">

<img src="images/temple2.jpg">

<h3>Meenakshi Temple</h3>

<p>Located in Madurai.</p>

</div>

`;

}

else if(value=="japan"){

results.innerHTML=`

<div class="card">

<img src="images/japan1.jpg">

<h3>Mount Fuji</h3>

<p>Japan's tallest mountain.</p>

</div>

<div class="card">

<img src="images/japan2.jpg">

<h3>Tokyo Tower</h3>

<p>One of the famous landmarks.</p>

</div>

`;

}

else{

results.innerHTML="<h2>No Recommendation Found</h2>";

}

}