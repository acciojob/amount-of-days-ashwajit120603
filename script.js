//your JS code here. If required.


function daysOfYear(value) {
	if(value%4==0 ||(value%400==0 &&value%100!=0)){
		return 365;
	}else{
		return 364;
	}
	
}