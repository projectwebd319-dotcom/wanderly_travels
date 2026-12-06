// Wanderly Travels - script.js (Module 4)
function showError(id, msg){
  var f=document.getElementById(id);
  f.classList.add('invalid');
  document.getElementById(id+'Err').textContent=msg;
}
function clearError(id){
  document.getElementById(id).classList.remove('invalid');
  document.getElementById(id+'Err').textContent='';
}
function validateForm(){
  var ok=true;
  var name=document.getElementById('fullname').value.trim();
  var email=document.getElementById('email').value.trim();
  var phone=document.getElementById('phone').value.trim();
  var msg=document.getElementById('message').value.trim();
  ['fullname','email','phone','message'].forEach(clearError);
  if(name.length<3){showError('fullname','Please enter your full name (at least 3 letters).');ok=false;}
  var emailPattern=/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  if(!emailPattern.test(email)){showError('email','Enter a valid email, e.g. name@example.com.');ok=false;}
  if(!/^[6-9][0-9]{9}$/.test(phone)){showError('phone','Enter a 10-digit Indian mobile number.');ok=false;}
  if(msg.length<10){showError('message','Message must be at least 10 characters.');ok=false;}
  if(!ok){alert('Please correct the highlighted fields.');return false;}
  document.getElementById('toast').style.display='block';
  return false; // static site: show confirmation instead of posting
}
function calculateTotal(){
  var price=parseInt(document.getElementById('package').value,10);
  var people=parseInt(document.getElementById('people').value,10);
  if(isNaN(people)||people<1||people>20){
    document.getElementById('total').textContent='Enter 1 to 20 travellers.';return;
  }
  var total=price*people;
  if(people>=5){total=total-(total*10/100);} // group discount
  document.getElementById('total').textContent='Estimated total: Rs. '+total.toLocaleString('en-IN');
}
function toggleMenu(){
  var m=document.getElementById('menu');
  if(m.classList.contains('open')){m.classList.remove('open');}
  else{m.classList.add('open');}
}
var packageList=[
  {name:'Royal Rajasthan',price:18500},
  {name:'Manali Adventure',price:14000},
  {name:'Goa Beach Break',price:11500}
];
function fillPackages(){
  var sel=document.getElementById('package');
  if(!sel){return;}
  for(var i=0;i<packageList.length;i++){
    var opt=document.createElement('option');
    opt.value=packageList[i].price;
    opt.text=packageList[i].name;
    sel.add(opt);
  }
}
window.addEventListener('DOMContentLoaded',function(){
  var y=document.getElementById('year'); if(y){y.textContent=new Date().getFullYear();}
  fillPackages();
});
