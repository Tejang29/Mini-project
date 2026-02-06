const map =new Map()
map.set('IN', 'INDIA')
map.set('USA','UNITED STATES OF AMERICA')
map.set('FR','FRANCE')


for (const [key,values] of map){
    console.log(key ,"->" ,values)
}