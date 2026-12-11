  const pass_length = document.getElementById('range');
  const length = document.getElementById('length');
  const upper_check = document.getElementById('upper_check');
  const lower_check = document.getElementById('lower_check');
  const nums_check = document.getElementById('nums_check');
  const symbs_check = document.getElementById('symbs_check');

  let savelength = pass_length.value;
  pass_length.addEventListener('input', function() {
    length.textContent = this.value;
    savelength = parseInt(this.value, 10);

    const max = pass_length.max || 100;
    const min = pass_length.min || 0;
    const fill_color = (((parseInt(this.value, 10))-min)/(max-min)) * 100;

    this.style.background = `linear-gradient(90deg, #34c859 ${fill_color}%, rgb(214, 214, 214) ${fill_color}%)`;
  });

  function gen_pass() {
    const nums = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; //10
    const upper_case = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]; //26
    const lower_case = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']; //26
    const symbs = ["@", "#", "$", "%", "&", "*", "?"]; //7
    
    let random = new Uint8Array(1);
    let init_pass = [];
    let password = [];
    const types_chars = [];
    let loop_length = savelength;

    function checkbox(fun_name, fun_check){
      if(fun_check.checked){
        crypto.getRandomValues(random);
        init_pass.push(fun_name[random[0] % fun_name.length]);
        // init_pass.push(fun_name[Math.floor(Math.random() * fun_name.length)]);
        loop_length--;
        types_chars.push(fun_name);
      }
    }

    if(upper_check.checked){checkbox(upper_case, upper_check)};
    if(lower_check.checked){checkbox(lower_case, lower_check)};
    if(nums_check.checked){checkbox(nums, nums_check)};
    if(symbs_check.checked){checkbox(symbs, symbs_check)};

    // if(upper_check.checked){
    //   init_pass.push(upper_case[Math.floor(Math.random() * upper_case.length)]);
    //   loop_length--;
    // }
    // if(lower_check.checked){
    //   init_pass.push(lower_case[Math.floor(Math.random() * lower_case.length)]);
    //   loop_length--;
    // }
    // if(nums_check.checked){
    //   init_pass.push(nums[Math.floor(Math.random() * nums.length)]);
    //   loop_length--;
    // }
    // if(symbs_check.checked){
    //   init_pass.push(symbs[Math.floor(Math.random() * symbs.length)]);
    //   loop_length--;
    // }

    if(types_chars.length === 0){
      document.getElementById('gen_pass').textContent = 'Select atleast one option';
      return;
    }

    function charSelector(){
      for(let i = 0; i<loop_length; i++){
        crypto.getRandomValues(random);
        const chartype = types_chars[random[0] % types_chars.length];
        // const chartype = types_chars[Math.floor(Math.random() * types_chars.length)];
        init_pass.push(chartype[random[0] % chartype.length]);
        // init_pass.push(chartype[Math.floor(Math.random() * chartype.length)]);
      }
    }
    charSelector();
  //Normal shuffling
    // let noof_nums = 2;
    // let noof_lower_case = 3;
    // let noof_upper_case = 3;
    // let noof_symbs = 2;

    // function randomize(fun_name, fun_length){
    //   for (i = 0; i < fun_length; i++) {
    //     init_pass.push(fun_name[Math.floor(Math.random() * fun_name.length)]);
    //   }
    // }
    // randomize(nums, noof_nums);
    // randomize(lower_case, noof_lower_case);
    // randomize(upper_case, noof_upper_case);
    // randomize(symbs, noof_symbs);

  //Shuffling with Object method
    // let arr2 = [];
    // for (i = 0; i < savelength; i++) {
    //   arr2.push(Math.random().toFixed(2));
    // }
    // arr2 = {...arr2 };
    // arr2 = Object.entries(arr2).sort(([, a], [, b]) => a - b).map(([value]) => value);
    // arr2.forEach((i) => {
    //   password.push(init_pass[i]);
    // });

  //Fisher Yates algorithm method
    function fisher_Yates(){
      let last_index = init_pass.length - 1;
      while(last_index > 0){
        crypto.getRandomValues(random)
        // let rand_index = Math.floor(Math.random() * init_pass.length);
        let rand_index = random[0] % savelength;
        let temp = init_pass[rand_index];
        init_pass[rand_index] = init_pass[last_index];
        init_pass[last_index] = temp;
        last_index--;
      }
    }
    fisher_Yates();
    password = init_pass;
    document.getElementById("gen_pass").textContent = password.join("");
  };

  function copy() {
    let pwd = document.getElementById("gen_pass").textContent;
    navigator.clipboard.writeText(pwd);
    console.log("Copied to Clipboard");
  };