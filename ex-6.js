let height = undefined;
let result;

function findHeight(height) {
    return height ?? "Height is not defined"
};

result = findHeight(height);

console.log(result); //  Result ควรจะได้ออกมาเป็น “Height is not defined”
