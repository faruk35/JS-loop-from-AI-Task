for ( let i = 0; i <= 50 ; i++ ) {
    if ( i === 35) {
        break;
    }else if (i % 6 === 0) {
        continue;
    }else{
        console.log(i)
    }
}