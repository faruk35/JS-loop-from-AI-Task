let count = 4; 

while ( count <= 80) {
    count++
    if ( count === 45) {
        break;
    } else if (count % 7 === 0 ) {
        continue;
    }else{
        console.log(count)
    }
}

