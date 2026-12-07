const challenges=[
  {id:'painted',title:'涂抹两个相邻数字',tag:'T1 · 枚举拼接',file:'painted_digits.cpp',hint:'课堂代码版本二：枚举 00—99，无需标准输入。',input:'',code:`#include <bits/stdc++.h>
using namespace std;
int main(){
    for(int i = 0; i <= 99; i++){
        int num = 10047 + i * 100;
        if(num % 37 == 0 || num % 67 == 0){
            cout << num << "\n";
        }
    }
    return 0;
}`},
  {id:'shopping',title:'逛商场',tag:'T2 · 顺序更新',file:'shopping.cpp',hint:'按资料顺序输入：n，n 个商品价格，最后输入金额 x。',input:'',code:`#include <bits/stdc++.h>
using namespace std;
int main(){
    int a[110], n, x, cnt = 0;
    cin >> n;
    for(int i = 1; i <= n; i++) cin >> a[i];
    cin >> x;
    for(int i = 1; i <= n; i++){
        if(x >= a[i]){
            cnt++;
            x -= a[i];
        }
    }
    cout << cnt;
    return 0;
}`},
  {id:'lights',title:'开关灯',tag:'T3 · 状态翻转',file:'lights.cpp',hint:'课堂代码读取灯的数量 n。',input:'',code:`#include <bits/stdc++.h>
using namespace std;
int main(){
    int a[5010] = {}, n;
    cin >> n;
    for(int i = 1; i <= n; i++){
        for(int j = i; j <= n; j += i){
            a[j] = 1 - a[j];
        }
    }
    for(int i = 1; i <= n; i++){
        if(a[i] == 1) cout << i << " ";
    }
    return 0;
}`},
  {id:'coins',title:'金币',tag:'T4 · 分阶段累加',file:'coins.cpp',hint:'课堂代码方法二：读取总天数 k。',input:'',code:`#include <bits/stdc++.h>
using namespace std;
int main(){
    int k, sum = 0, day = 0, coin = 1;
    cin >> k;
    for(int i = 1; i <= k; i++){
        sum += coin;
        day++;
        if(day == coin){
            coin++;
            day = 0;
        }
    }
    cout << sum;
    return 0;
}`},
  {id:'josephus',title:'约瑟夫问题',tag:'T5 · 环形移动',file:'josephus.cpp',hint:'课堂代码依次读取人数 n 和报数 m。',input:'',code:`#include <bits/stdc++.h>
using namespace std;
int main(){
    int n, m;
    cin >> n >> m;
    int a[110] = {};
    int p = 1, i = 0, out = 0;
    while(out < n){
        if(a[p] == 0) i++;
        if(i == m){
            out++;
            i = 0;
            cout << p << " ";
            a[p] = 1;
        }
        p = p % n + 1;
    }
    return 0;
}`},
  {id:'clear',title:'数组清零',tag:'T6 · while + flag',file:'array_clear.cpp',hint:'按资料顺序输入：n，然后输入 n 个数组元素。',input:'',code:`#include <bits/stdc++.h>
using namespace std;
int main(){
    int a[110], n, cnt = 0;
    cin >> n;
    for(int i = 1; i <= n; i++) cin >> a[i];
    while(1){
        int flag = 1;
        for(int i = 1; i <= n; i++){
            if(a[i] != 0) flag = 0;
        }
        if(flag == 1) break;
        int k = 1, minn = 1000000000;
        for(int i = 1; i <= n; i++){
            if(a[i] >= a[k]) k = i;
            if(a[i] != 0) minn = min(minn, a[i]);
        }
        a[k] -= minn;
        cnt++;
    }
    cout << cnt;
    return 0;
}`},
  {id:'water',title:'接水问题',tag:'T7 · 逐秒模拟',file:'water_queue.cpp',hint:'按资料顺序输入：人数 n、水龙头数 m，然后输入 n 个接水量。',input:'',code:`#include <bits/stdc++.h>
using namespace std;
int main(){
    int a[10010], w[10010], n, m;
    cin >> n >> m;
    for(int i = 1; i <= n; i++) cin >> w[i];
    for(int i = 1; i <= m; i++) a[i] = w[i];
    int cnt = 0, last = m + 1;
    while(1){
        cnt++;
        int flag = 0;
        for(int i = 1; i <= m; i++){
            a[i]--;
            if(a[i] == 0 && last <= n) a[i] = w[last++];
            if(a[i] > 0) flag = 1;
        }
        if(flag == 0) break;
    }
    cout << cnt;
    return 0;
}`}
];
const list=document.querySelector('#challenge-list'),code=document.querySelector('#portal-code'),input=document.querySelector('#stdin'),output=document.querySelector('#output'),fileName=document.querySelector('#file-name'),hint=document.querySelector('#input-hint'),status=document.querySelector('#run-status'),runButton=document.querySelector('#run-code'),drafts=new Map();let active=challenges[0];
function selectChallenge(item){if(active)drafts.set(active.id,code.value);active=item;code.value=drafts.get(item.id)||item.code;input.value=item.input;fileName.textContent=item.file;hint.textContent=item.hint;output.textContent='等待运行…';status.textContent='READY';status.classList.remove('is-error');document.querySelectorAll('.challenge').forEach(btn=>btn.classList.toggle('active',btn.dataset.id===item.id))}
challenges.forEach(item=>{const button=document.createElement('button');button.className='challenge';button.dataset.id=item.id;button.innerHTML=`<b>${item.title}</b>${item.tag}`;button.addEventListener('click',()=>selectChallenge(item));list.append(button)});
runButton.addEventListener('click',async()=>{if(!code.value.trim()){output.textContent='请先输入 C++ 源代码。';status.textContent='ERROR';status.classList.add('is-error');return}drafts.set(active.id,code.value);status.textContent='COMPILING';status.classList.remove('is-error');output.textContent='正在编译并运行…';runButton.disabled=true;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);try{const response=await fetch('https://wandbox.org/api/compile.json',{method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({compiler:'gcc-13.2.0',code:code.value,stdin:input.value,options:'warning,boost-nothing'})});if(!response.ok)throw new Error(`编译服务返回 ${response.status}`);const result=await response.json(),compileText=[result.compiler_output,result.compiler_error].filter(Boolean).join('\n').trim(),runText=[result.program_output,result.program_error].filter(Boolean).join('\n').trim();if(result.compiler_error){output.textContent=`编译错误：\n${compileText}`;status.textContent='COMPILE ERROR';status.classList.add('is-error')}else if(result.status!=='0'){output.textContent=runText||result.program_message||`程序退出状态：${result.status}`;status.textContent='RUNTIME ERROR';status.classList.add('is-error')}else{output.textContent=`${compileText?`编译提示：\n${compileText}\n\n`:''}${runText||'（程序运行成功，没有输出）'}`;status.textContent='SUCCESS'}}catch(error){output.textContent=error.name==='AbortError'?'编译超时，请检查代码是否存在死循环。':`暂时无法连接编译服务：${error.message}`;status.textContent='ERROR';status.classList.add('is-error')}finally{clearTimeout(timer);runButton.disabled=false}});
document.querySelector('#copy-code').addEventListener('click',async event=>{try{await navigator.clipboard.writeText(code.value);event.currentTarget.textContent='已复制'}catch{event.currentTarget.textContent='复制失败'}setTimeout(()=>event.currentTarget.textContent='复制代码',1200)});document.querySelector('#reset-code').addEventListener('click',()=>{code.value=active.code;drafts.delete(active.id);output.textContent='已恢复课堂源码，等待运行…';status.textContent='READY';status.classList.remove('is-error');code.focus()});code.addEventListener('keydown',event=>{if(event.key!=='Tab')return;event.preventDefault();code.setRangeText('    ',code.selectionStart,code.selectionEnd,'end')});addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('#progress').style.width=`${max?scrollY/max*100:0}%`},{passive:true});selectChallenge(active);
