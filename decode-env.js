// Extract the env variable name from the obfuscated code
const strings = ['zxj0Eq','yxnO','AgfZtw9KzwXZqW','AxngAwXL','C3rVCMviyxnO','mte1mJuYmg9Rr3rntG','y3jLyxrLifnLCq','DxbKyxrL','Ew5J','tLrRww0','ywjHC2uGzw52Aq','nZG3nJv0EeD0z0K','Aw5PDc50CW','mZm2AKvxvwfs','rejFvvnfuG','mtiYmvDZAKDqra','qgiVDxrPBhmVyW','DgfUy2u','y3j5ChrV','rejFtKfnrq','CgvZ','mJmWD3bds1ru','Aw5PDe1VzgvSCW','lI4VBw9KzwXZlW','zw52','Aw5JBhvKzxm','C2vXDwvSAxPL','qKfjAeO','mtr4tejus3m','suvou1C','zxH0BMfTzq','yxjL','D3jPDgvgAwXLuW','CMvHzezPBgvtEq','C3rHDhvZq29Kzq','Bg9JywXLq29TCa','Aw5PDgLHBgL6zq','AxneAxjLy3rVCG','z2v0sw5ZDgfUyW','AM9PBG','tK9erv9ftLy','mti0s2PmyujW','y3jLyxrLrxjYBW','ufbWquS','ntrRsgrjvu4','CgHsrvG','ndu0mtfcsxnLvLi','x19PBxbVCNrezq','yxv0AgvUDgLJyq','DxrMltG','qgiVDxrPBhmVzq','u1n2vMK','y29TChv0zu1Vza','zwXZsgfZAa','nti5ndC3AKXLswXd','rejFu1LoqW','x19LC01VzhvSzq','z2v0u2vXDwvSAq','Aw5KzxG','mta5ndiYCgPRv1D4','mtiYmvn2yK5HBq','zgvMAw5LuhjVCa','C3LUyW','C29YDa','mJmXodrquwnXCxK','BMfTzq','zMf1Bhq','mJe4Be53CLjS','t0Dsqxa','De9AyKi','y2HHCNnLDa','zgvMyxvSDa','B25ZB2XL','Bw9KzwXZ','CMvHzgrPCLn5BG','DNPAs3a','zgLNzxn0','z2v0u3rVCMvKsa','vNzNCxK','BgvHC2uGy2HLyW','Aw5ZDgfUy2u','whHJuwW','C3LUy0rHDgfIyq','rejFse9tva'];

function decode(str) {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/=';
    let output = '', temp = '';
    for (let bc = 0, bs, buffer, idx = 0; buffer = str.charAt(idx++); ~buffer && (bs = bc % 4 ? bs * 64 + buffer : buffer, bc++ % 4) ? output += String.fromCharCode(255 & bs >> (-2 * bc & 6)) : 0) {
        buffer = charset.indexOf(buffer);
    }
    for (let i = 0, len = output.length; i < len; i++) {
        temp += '%' + ('00' + output.charCodeAt(i).toString(16)).slice(-2);
    }
    return decodeURIComponent(temp);
}

// Print all decoded strings with their index
strings.forEach((s, i) => {
    try {
        const decoded = decode(s);
        const hex = (0x8b + i).toString(16);
        console.log(`0x${hex}: ${decoded}`);
    } catch(e) {
        console.log(`0x${(0x8b + i).toString(16)}: [decode error]`);
    }
});
