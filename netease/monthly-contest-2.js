const challenges=[
{id:'magic',title:'魔法阵',tag:'T1 · 枚举反推',file:'magic_array.cpp',hint:'输入 a b c，枚举 x 并反推 y。',input:'3 5 24',code:`#include <bits/stdc++.h>
using namespace std;
int main(){
    long long a,b,c,flag=0; cin>>a>>b>>c;
    for(int x=1;x<=1000000;x++){
        if((c-a*x)%b==0){ int y=(c-a*x)/b; if(y>=1){ cout<<x<<" "<<y<<"\\n"; flag=1; } }
    }
    if(flag==0) cout<<-1;
}`},
{id:'supply',title:'补给物资',tag:'T2 · 枚举起点',file:'supply.cpp',hint:'输入 n c，再输入 n 个物资重量。',input:'5 10\n4 6 3 8 2',code:`#include <bits/stdc++.h>
using namespace std;
int main(){
    int w[1010]={},n,c; cin>>n>>c;
    for(int i=1;i<=n;i++) cin>>w[i];
    int res=0;
    for(int i=1;i<=n;i++){
        int cnt=0,sum=0;
        for(int j=i;j<=n;j++) if(sum+w[j]<=c){cnt++;sum+=w[j];}
        res=max(res,cnt);
    }
    cout<<res;
}`},
{id:'coins',title:'天降金币',tag:'T3 · 方向模拟',file:'falling_coins.cpp',hint:'输入 n m k，再输入 k 个金币坐标和轨迹字符串。',input:'5 5 4\n1 2\n1 3\n2 3\n3 3\nSDDO',code:`#include <bits/stdc++.h>
using namespace std;
int main(){
    int a[1000010]={},b[1000010]={},n,m,k; cin>>n>>m>>k;
    for(int i=0;i<k;i++) cin>>a[i]>>b[i];
    string s; cin>>s; int x=1,y=1,cnt=0;
    for(int i=0;i<s.size();i++){
        if(s[i]=='W')x--; else if(s[i]=='A')y--; else if(s[i]=='S')x++; else if(s[i]=='D')y++;
        if(x==a[i]&&y==b[i])cnt++;
    }
    cout<<cnt;
}`},
{id:'climb',title:'爬山',tag:'T4 · 峰谷分段',file:'climb.cpp',hint:'输入 n m，再输入 n 个景点海拔。',input:'7 5\n1 3 6 2 4 8 7',code:`#include <bits/stdc++.h>
using namespace std;
const int N=1e5+10; long long a[N],n,m;
int main(){
    cin>>n>>m; for(int i=1;i<=n;i++)cin>>a[i];
    long long sum1=0,sum2=0,last=a[1];
    for(int i=3;i<=n;i++){
        if(a[i]<a[i-1]&&a[i-1]>a[i-2]){ if(a[i-1]-last<m)sum1+=a[i-1]-last; last=a[i-1]; }
        else if(a[i]>a[i-1]&&a[i-1]<a[i-2]){ if(last-a[i-1]<m)sum2+=last-a[i-1]; last=a[i-1]; }
    }
    if(a[n]>last&&a[n]-last<m)sum1+=a[n]-last;
    if(a[n]<last&&last-a[n]<m)sum2+=last-a[n];
    cout<<sum1<<" "<<sum2;
}`}
];
const list=document.querySelector('#challenge-list'),code=document.querySelector('#portal-code'),input=document.querySelector('#stdin'),output=document.querySelector('#output'),fileName=document.querySelector('#file-name'),hint=document.querySelector('#input-hint'),status=document.querySelector('#run-status'),runButton=document.querySelector('#run-code'),drafts=new Map();let active=challenges[0];
function selectChallenge(item){if(active)drafts.set(active.id,code.value);active=item;code.value=drafts.get(item.id)||item.code;input.value=item.input;fileName.textContent=item.file;hint.textContent=item.hint;output.textContent='等待运行…';status.textContent='READY';status.classList.remove('is-error');document.querySelectorAll('.challenge').forEach(b=>b.classList.toggle('active',b.dataset.id===item.id))}
challenges.forEach(item=>{const b=document.createElement('button');b.className='challenge';b.dataset.id=item.id;b.innerHTML=`<b>${item.title}</b>${item.tag}`;b.onclick=()=>selectChallenge(item);list.append(b)});
runButton.onclick=async()=>{status.textContent='COMPILING';output.textContent='正在编译并运行…';runButton.disabled=true;try{const r=await fetch('https://wandbox.org/api/compile.json',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({compiler:'gcc-13.2.0',code:code.value,stdin:input.value,options:'warning,boost-nothing'})}),x=await r.json();if(x.compiler_error||x.status!=='0'){output.textContent=[x.compiler_error,x.program_error,x.program_message].filter(Boolean).join('\n');status.textContent='ERROR';status.classList.add('is-error')}else{output.textContent=x.program_output||'（程序运行成功）';status.textContent='SUCCESS'}}catch(e){output.textContent='编译服务暂时不可用';status.textContent='ERROR'}finally{runButton.disabled=false}};
document.querySelector('#copy-code').onclick=async e=>{try{await navigator.clipboard.writeText(code.value);e.currentTarget.textContent='已复制'}catch{}setTimeout(()=>e.currentTarget.textContent='复制代码',1200)};document.querySelector('#reset-code').onclick=()=>{code.value=active.code;output.textContent='已恢复源码'};code.onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();code.setRangeText('    ',code.selectionStart,code.selectionEnd,'end')}};addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;document.querySelector('#progress').style.width=`${m?scrollY/m*100:0}%`},{passive:true});selectChallenge(active);
