import { lazy } from "react";

function sumUntilZero(arr) {
    let sum =0;
    let i=0;
    while(arr[i]!=0){
        sum +=arr[i]
        i++;
    }
    return sum;
 }
