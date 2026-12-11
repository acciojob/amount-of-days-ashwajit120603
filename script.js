//your JS code here. If required.


function daysOfAYear(value){
	if(value%400==0){
		return 366;
	}else if(value%4==0){
		return 366;
	}else if(value%100==0){
		return 365;
	}else{
		return 365;
	}
}