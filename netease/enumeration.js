const challenges=[
  {id:'painted',title:'涂抹一个数字',tag:'T1 · 单层枚举',file:'painted_digit.cpp',hint:'课堂代码枚举 25450 到 25459，无需标准输入。',input:'',code:`#include <iostream>
using namespace std;
int main(){
    for(int i = 25450; i <= 25459; i++){
        if(i % 37 == 0 || i % 67 == 0){
            cout << i << "\n";
        }
    }
    return 0;
}`},
  {id:'fill',title:'填数字',tag:'T2 · 两层枚举',file:'fill_digits.cpp',hint:'课堂代码枚举 i、j 的 81 种组合，无需标准输入。',input:'',code:`#include <iostream>
using namespace std;
int main(){
    for(int i = 1; i <= 9; i++){
        for(int j = 1; j <= 9; j++){
            int num1 = 1010 * i + 101 * j;
            int num2 = i * 11;
            int num3 = 3 * j;
            int num4 = 1111 * j;
            if(i != j && num1 * num2 == num3 * num4){
                cout << i << " " << j << "\n";
            }
        }
    }
    return 0;
}`},
  {id:'cube',title:'完美立方数',tag:'T3 · 标记变量',file:'perfect_cube.cpp',hint:'课堂代码读取一个正整数 a。',input:'',code:`#include <iostream>
using namespace std;
int main(){
    int a, flag = 0;
    cin >> a;
    for(int b = 2; b <= a; b++){
        for(int c = b; c <= a; c++){
            for(int d = c; d <= a; d++){
                if(a * a * a == b * b * b + c * c * c + d * d * d){
                    cout << b << " " << c << " " << d << "\n";
                    flag = 1;
                }
            }
        }
    }
    if(flag == 0) cout << -1;
    return 0;
}`},
  {id:'hundred',title:'百钱买百鸡',tag:'T4 · 三层枚举',file:'hundred_chickens.cpp',hint:'课堂代码使用固定的 100 文、100 只，无需标准输入。',input:'',code:`#include <iostream>
using namespace std;
int main(){
    for(int i = 0; i <= 20; i++){
        for(int j = 0; j <= 33; j++){
            for(int k = 0; k <= 100; k++){
                if(k % 3 == 0 && i + j + k == 100 &&
                   5 * i + 3 * j + k / 3 == 100){
                    cout << i << " " << j << " " << k << "\n";
                }
            }
        }
    }
    return 0;
}`},
  {id:'general',title:'参数化百鸡问题',tag:'T5 · 降维计数',file:'chicken_count.cpp',hint:'课堂代码依次读取 x、y、z、n、m。',input:'',code:`#include <iostream>
using namespace std;
int main(){
    int x, y, z, n, m, cnt = 0;
    cin >> x >> y >> z >> n >> m;
    for(int i = 0; i <= m; i++){
        for(int j = 0; j <= m; j++){
            int k = m - i - j;
            if(k >= 0 && k % z == 0 && i * x + j * y + k / z == n){
                cnt++;
            }
        }
    }
    cout << cnt;
    return 0;
}`},
  {id:'gems',title:'存放宝石',tag:'T6 · 枚举最值',file:'gems.cpp',hint:'课堂代码方法一：读取宝石数 n。',input:'',code:`#include <iostream>
#include <algorithm>
using namespace std;
int main(){
    int n, minn = 1000000000;
    cin >> n;
    for(int i = 0; i <= n / 3; i++){
        if((n - 3 * i) % 5 == 0){
            int j = (n - 3 * i) / 5;
            minn = min(minn, i + j);
        }
    }
    if(minn == 1000000000) cout << -1;
    else cout << minn;
    return 0;
}`},
  {id:'station',title:'车站',tag:'T7 · 枚举递推',file:'station.cpp',hint:'课堂代码依次读取 a、n、m、x。',input:'',code:`#include <iostream>
using namespace std;
int main(){
    int up[25], down[25], sum[25];
    int a, n, m, x;
    cin >> a >> n >> m >> x;
    sum[1] = up[1] = sum[2] = a;
    for(int k = 0; ; k++){
        up[2] = down[2] = k;
        for(int i = 3; i <= n - 1; i++){
            up[i] = up[i - 1] + up[i - 2];
            down[i] = up[i - 1];
            sum[i] = sum[i - 1] + up[i] - down[i];
        }
        if(sum[n - 1] == m){
            cout << sum[x];
            break;
        }
    }
    return 0;
}`}
];
const list=document.querySelector('#challenge-list'),code=document.querySelector('#portal-code'),input=document.querySelector('#stdin'),output=document.querySelector('#output'),fileName=document.querySelector('#file-name'),hint=document.querySelector('#input-hint'),status=document.querySelector('#run-status'),runButton=document.querySelector('#run-code'),drafts=new Map();let active=challenges[0];
function selectChallenge(item){if(active)drafts.set(active.id,code.value);active=item;code.value=drafts.get(item.id)||item.code;input.value=item.input;fileName.textContent=item.file;hint.textContent=item.hint;output.textContent='等待运行…';status.textContent='READY';status.classList.remove('is-error');document.querySelectorAll('.challenge').forEach(btn=>btn.classList.toggle('active',btn.dataset.id===item.id))}
challenges.forEach(item=>{const button=document.createElement('button');button.className='challenge';button.dataset.id=item.id;button.innerHTML=`<b>${item.title}</b>${item.tag}`;button.addEventListener('click',()=>selectChallenge(item));list.append(button)});
runButton.addEventListener('click',async()=>{if(!code.value.trim()){output.textContent='请先输入 C++ 源代码。';status.textContent='ERROR';status.classList.add('is-error');return}drafts.set(active.id,code.value);status.textContent='COMPILING';status.classList.remove('is-error');output.textContent='正在编译并运行…';runButton.disabled=true;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);try{const response=await fetch('https://wandbox.org/api/compile.json',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({compiler:'gcc-13.2.0',code:code.value,stdin:input.value,options:'warning,boost-nothing'})});if(!response.ok)throw new Error(`编译服务返回 ${response.status}`);const result=await response.json(),compileText=[result.compiler_output,result.compiler_error].filter(Boolean).join('\n').trim(),runText=[result.program_output,result.program_error].filter(Boolean).join('\n').trim();if(result.compiler_error){output.textContent=`编译错误：\n${compileText}`;status.textContent='COMPILE ERROR';status.classList.add('is-error')}else if(result.status!=='0'){output.textContent=runText||result.program_message||`程序退出状态：${result.status}`;status.textContent='RUNTIME ERROR';status.classList.add('is-error')}else{output.textContent=`${compileText?`编译提示：\n${compileText}\n\n`:''}${runText||'（程序运行成功，没有输出）'}`;status.textContent='SUCCESS'}}catch(error){output.textContent=error.name==='AbortError'?'编译超时，请检查代码是否存在死循环。':`暂时无法连接编译服务：${error.message}`;status.textContent='ERROR';status.classList.add('is-error')}finally{clearTimeout(timer);runButton.disabled=false}});
document.querySelector('#copy-code').addEventListener('click',async event=>{try{await navigator.clipboard.writeText(code.value);event.currentTarget.textContent='已复制'}catch{event.currentTarget.textContent='复制失败'}setTimeout(()=>event.currentTarget.textContent='复制代码',1200)});document.querySelector('#reset-code').addEventListener('click',()=>{code.value=active.code;drafts.delete(active.id);output.textContent='已恢复课堂源码，等待运行…';status.textContent='READY';status.classList.remove('is-error');code.focus()});code.addEventListener('keydown',event=>{if(event.key!=='Tab')return;event.preventDefault();code.setRangeText('    ',code.selectionStart,code.selectionEnd,'end')});addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('#progress').style.width=`${max?scrollY/max*100:0}%`},{passive:true});selectChallenge(active);
