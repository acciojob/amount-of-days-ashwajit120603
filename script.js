//your JS code here. If required.


function daysOfAYear(value) {
	if(value % 400 === 0 || (value % 4 === 0 && value % 100 !== 0)){
		return 366;
	}else{
		return 365;
	}
	
}