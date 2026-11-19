// let s = 'abcde';
// const arr = new Array(s.length);
// for(let i  = 0; i < s.length; i++)
// {
//     arr[i] = s[i];
//     console.log(arr[i]);
// }

// let n = 12345;
// let str = String(n);
// const arr1 = new Array(str.length);
// for(let i  = 0; i < str.length; i++)
// {
//     arr1[i] = str[i];
//     console.log(arr1[i]);
// }

// let n = 12345;
// let str = String(n);
// const arr1 = new Array(str.length);
// for(let i = str.length; i >= 0; i--)
// {
//     arr1[i] = str[i];
//     console.log(arr1[i]);
// }

// let n = 12345;
// let str = String(n);
// let sum = 0;
// const arr1 = new Array(str.length);
// for(let i  = 0; i < str.length; i++)
// {
//    sum += Number(str[i]);
// }
// console.log(sum);

// const arr = new Array(10);
// for(let i  = 1; i <= 10; i++)
// {
//     arr[i] = i;
//     console.log(arr[i]);
// }

// const arr = new Array(50);
// for(let i  = 2; i <= 100; i+=2)
// {
//     arr[i] = i;
//     console.log(arr[i]);
// }

// const arr = [1.456, 2.125, 3.32, 4.1, 5.34];
// for(let i  = 1; i < arr.length; i++)
// {
//     arr[i] = i
//     console.log(arr[i]);
// }

// const arr = ['http://example.com', 'https://example.com', 'ftp://files.com', 'http://test.ru'];
// const filtered = arr.filter(str => str.startsWith('http://'));

// const arr = new Array(5);
// for(let i =0;i < arr.length; i++)
// {
//     arr[i] = getRandomInt(100);
//     console.log(arr[i]);
// }

// function getRandomInt(max) {
//   return Math.floor(Math.random() * (max + 1));
// }

// let str = 'akj0';
// for(let i = 0; i < str.length; i++)
// {
//     if(str[i] == '0')
//     {
//         console.log(i);
//         break;
//     }else{
//         continue;
//     }
// }

let str = ['']

for(let i = 0; i < str.length; i++)
{
    if(str[i] == '0')
    {
        console.log(i);
        break;
    }else{
        continue;
    }
}