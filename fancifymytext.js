function makeBigger() {
	alert("Hello, world!");
	document.getElementById("stringInput").style.fontSize = "24pt";
}

function changeStyle() {
	alert("Style changed!");
	var input = document.getElementById("stringInput");
	var fancyRadio = document.getElementById("fancy");

	if (fancyRadio.checked) {
		input.style.fontWeight = "bold";
		input.style.color = "blue";
		input.style.textDecoration = "underline";
	} else {
		input.style.fontWeight = "normal";
		input.style.color = "black";
		input.style.textDecoration = "none";
	}
}

function mooText() {
	var input = document.getElementById("stringInput");
	
	// Convert all text to uppercase
	var str = input.value.toUpperCase();
	
	// Split for period
	var parts = str.split(".");
	
	// Join the parts with "-Moo." in between
	str = parts.join("-Moo.");
	
	// Put the updated text back inside the text box
	input.value = str;
}
