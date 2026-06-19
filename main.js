const usuarios = [
{"id":1,"first_name":"Geri","last_name":"Seven","email":"gseven0@bloglines.com","gender":"Female","ip_address":"81.173.15.88"},
{"id":2,"first_name":"Dyane","last_name":"Walthew","email":"dwalthew1@epa.gov","gender":"Female","ip_address":"251.165.185.66"},
{"id":3,"first_name":"Hewitt","last_name":"Bedenham","email":"hbedenham2@ucoz.com","gender":"Male","ip_address":"30.128.34.212"},
{"id":4,"first_name":"Luise","last_name":"Ivashinnikov","email":"livashinnikov3@jalbum.net","gender":"Genderqueer","ip_address":"97.56.39.73"},
{"id":5,"first_name":"Bryon","last_name":"Durante","email":"bdurante4@pen.io","gender":"Male","ip_address":"109.39.12.68"},
{"id":6,"first_name":"Rosalynd","last_name":"Eringey","email":"reringey5@redcross.org","gender":"Female","ip_address":"174.127.36.218"},
{"id":7,"first_name":"Terry","last_name":"Pedroli","email":"tpedroli6@cbsnews.com","gender":"Male","ip_address":"18.20.227.123"},
{"id":8,"first_name":"King","last_name":"Flowitt","email":"kflowitt7@eventbrite.com","gender":"Male","ip_address":"47.171.140.89"},
{"id":9,"first_name":"Dermot","last_name":"Coughlin","email":"dcoughlin8@com.com","gender":"Male","ip_address":"141.229.122.211"},
{"id":10,"first_name":"Mia","last_name":"Halliburton","email":"mhalliburton9@hp.com","gender":"Female","ip_address":"20.99.216.34"},
{"id":11,"first_name":"Ilyse","last_name":"Trunks","email":"itrunksa@reuters.com","gender":"Female","ip_address":"157.29.128.6"},
{"id":12,"first_name":"Erastus","last_name":"Wilstead","email":"ewilsteadb@google.cn","gender":"Male","ip_address":"38.4.26.31"},
{"id":13,"first_name":"Randolf","last_name":"Mix","email":"rmixc@nydailynews.com","gender":"Male","ip_address":"9.248.49.29"},
{"id":14,"first_name":"Niel","last_name":"Basilio","email":"nbasiliod@live.com","gender":"Male","ip_address":"205.210.47.58"},
{"id":15,"first_name":"Jocko","last_name":"Jozwik","email":"jjozwike@ehow.com","gender":"Male","ip_address":"167.251.212.22"},
{"id":16,"first_name":"Fey","last_name":"Fox","email":"ffoxf@so-net.ne.jp","gender":"Female","ip_address":"29.210.63.26"},
{"id":17,"first_name":"Jessamine","last_name":"Krysztowczyk","email":"jkrysztowczykg@ihg.com","gender":"Female","ip_address":"159.177.43.229"},
{"id":18,"first_name":"Whit","last_name":"Barnewall","email":"wbarnewallh@admin.ch","gender":"Male","ip_address":"68.116.0.240"},
{"id":19,"first_name":"Tandi","last_name":"Arndtsen","email":"tarndtseni@nydailynews.com","gender":"Female","ip_address":"110.67.71.227"},
{"id":20,"first_name":"Lynette","last_name":"Predohl","email":"lpredohlj@state.gov","gender":"Female","ip_address":"97.204.24.1"},
{"id":21,"first_name":"Berkeley","last_name":"Sheron","email":"bsheronk@ebay.co.uk","gender":"Male","ip_address":"124.107.4.131"},
{"id":22,"first_name":"Maison","last_name":"de Tocqueville","email":"mdetocquevillel@census.gov","gender":"Male","ip_address":"107.92.82.46"},
{"id":23,"first_name":"Greg","last_name":"Ovitz","email":"govitzm@ow.ly","gender":"Male","ip_address":"64.167.200.114"},
{"id":24,"first_name":"Bone","last_name":"Treleaven","email":"btreleavenn@instagram.com","gender":"Polygender","ip_address":"200.45.107.63"},
{"id":25,"first_name":"Isidro","last_name":"Martinets","email":"imartinetso@parallels.com","gender":"Male","ip_address":"161.227.91.143"},
{"id":26,"first_name":"Carlos","last_name":"McClaren","email":"cmcclarenp@csmonitor.com","gender":"Male","ip_address":"145.226.56.41"},
{"id":27,"first_name":"Elberta","last_name":"Kaveney","email":"ekaveneyq@storify.com","gender":"Female","ip_address":"222.76.79.55"},
{"id":28,"first_name":"Tricia","last_name":"Fransseni","email":"tfranssenir@amazon.de","gender":"Female","ip_address":"141.177.216.14"},
{"id":29,"first_name":"Vickie","last_name":"Hawtin","email":"vhawtins@ifeng.com","gender":"Female","ip_address":"99.249.121.166"},
{"id":30,"first_name":"Vivi","last_name":"Santus","email":"vsantust@ocn.ne.jp","gender":"Genderfluid","ip_address":"199.11.57.151"},
{"id":31,"first_name":"Amelie","last_name":"Satteford","email":"asattefordu@moonfruit.com","gender":"Female","ip_address":"224.70.36.31"},
{"id":32,"first_name":"Thia","last_name":"Landal","email":"tlandalv@wikispaces.com","gender":"Female","ip_address":"105.15.72.150"},
{"id":33,"first_name":"Rodger","last_name":"Goatcher","email":"rgoatcherw@netlog.com","gender":"Bigender","ip_address":"207.199.181.247"},
{"id":34,"first_name":"Lena","last_name":"Ovitts","email":"lovittsx@oracle.com","gender":"Female","ip_address":"192.238.177.177"},
{"id":35,"first_name":"Eirena","last_name":"Litherborough","email":"elitherboroughy@360.cn","gender":"Agender","ip_address":"223.248.248.68"},
{"id":36,"first_name":"Deana","last_name":"Wager","email":"dwagerz@abc.net.au","gender":"Female","ip_address":"33.7.231.182"},
{"id":37,"first_name":"Thebault","last_name":"Arunowicz","email":"tarunowicz10@icio.us","gender":"Male","ip_address":"113.28.153.238"},
{"id":38,"first_name":"Bobbie","last_name":"Mealing","email":"bmealing11@dailymail.co.uk","gender":"Female","ip_address":"247.111.124.233"},
{"id":39,"first_name":"Carola","last_name":"Stuther","email":"cstuther12@miitbeian.gov.cn","gender":"Female","ip_address":"145.147.99.135"},
{"id":40,"first_name":"Giselbert","last_name":"Novello","email":"gnovello13@sina.com.cn","gender":"Male","ip_address":"100.118.50.91"},
{"id":41,"first_name":"Darby","last_name":"Wheatley","email":"dwheatley14@reference.com","gender":"Female","ip_address":"93.97.100.37"},
{"id":42,"first_name":"Rani","last_name":"Twigger","email":"rtwigger15@sitemeter.com","gender":"Female","ip_address":"230.210.32.87"},
{"id":43,"first_name":"Cam","last_name":"Malins","email":"cmalins16@epa.gov","gender":"Female","ip_address":"133.88.114.145"},
{"id":44,"first_name":"Richmond","last_name":"Hitchens","email":"rhitchens17@gizmodo.com","gender":"Male","ip_address":"25.224.27.88"},
{"id":45,"first_name":"Kyrstin","last_name":"Swane","email":"kswane18@time.com","gender":"Female","ip_address":"152.23.123.224"},
{"id":46,"first_name":"Mickie","last_name":"Landreth","email":"mlandreth19@berkeley.edu","gender":"Female","ip_address":"160.49.158.85"},
{"id":47,"first_name":"Rhodie","last_name":"Eagan","email":"reagan1a@google.pl","gender":"Female","ip_address":"184.211.143.98"},
{"id":48,"first_name":"Darryl","last_name":"Upston","email":"dupston1b@google.de","gender":"Female","ip_address":"95.108.47.169"},
{"id":49,"first_name":"Floyd","last_name":"Flag","email":"fflag1c@netlog.com","gender":"Male","ip_address":"83.227.195.212"},
{"id":50,"first_name":"Minny","last_name":"Seawright","email":"mseawright1d@paginegialle.it","gender":"Female","ip_address":"79.93.48.13"}
];


const idBuscado = parseInt(prompt("Ingrese el ID del usuario que desea buscar"));

let usuarioEncontrado = null;

for (let i = 0; i < usuarios.length; i++) {
  if (usuarios[i].id === idBuscado) {
    usuarioEncontrado = usuarios[i];
  }
}

if (usuarioEncontrado === null) {
  alert("Usuario no encontrado");
} else {
  console.log("ID: " + usuarioEncontrado.id);
  console.log("Nombre: " + usuarioEncontrado.first_name + " " + usuarioEncontrado.last_name);
  console.log("Email: " + usuarioEncontrado.email);
  console.log("Género: " + usuarioEncontrado.gender);
  console.log("IP: " + usuarioEncontrado.ip_address);
}


let conteoGeneros = {};

for (let i = 0; i < usuarios.length; i++) {
  const genero = usuarios[i].gender;

  if (conteoGeneros[genero]) {
    conteoGeneros[genero] = conteoGeneros[genero] + 1;
  } else {
    conteoGeneros[genero] = 1;
  }
}

console.log(conteoGeneros);