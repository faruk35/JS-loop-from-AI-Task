let count = 1;

while (count <= 100) {
    if (count > 55) {
        break;
    }

    if (count % 10 === 0) {
        count++; 
        continue;
    }

    console.log(count);
    count++;
}
