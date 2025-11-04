function additon() {
            let firstvalue = parseInt(document.getElementById("demo").value);

            let secondvalue = parseInt(document.getElementById("demo1").value);


            console.log(firstvalue);
            console.log(secondvalue);

            let a = firstvalue + secondvalue;
            // document.getElementById("demo3").innerHTML = "result: " + a ;
            document.getElementById("demo4").value = "result: " + a;

        }
        function subraction() {
            let firstvalue = parseInt(document.getElementById("demo").value);

            let secondvalue = parseInt(document.getElementById("demo1").value);


            console.log(firstvalue);
            console.log(secondvalue);

            let s = firstvalue - secondvalue;
            document.getElementById("demo4").value = "result: " + s;
        }

        function Multiplication() {
            let firstvalue = parseInt(document.getElementById("demo").value);

            let secondvalue = parseInt(document.getElementById("demo1").value);


            console.log(firstvalue);
            console.log(secondvalue);

            let m = firstvalue * secondvalue;
            document.getElementById("demo4").value = "result: " + m;
        }

        function Division() {
            let firstvalue = parseInt(document.getElementById("demo").value);

            let secondvalue = parseInt(document.getElementById("demo1").value);


            console.log(firstvalue);
            console.log(secondvalue);

            let d = firstvalue / secondvalue;
            document.getElementById("demo4").value = "result: " + d;
        }