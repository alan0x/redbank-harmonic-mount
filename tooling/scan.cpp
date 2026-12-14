#include <cstdio>
#include <cmath>
#include <vector>
#include <algorithm>
#include <map>
#include <array>
#include <iostream>
#include <iomanip>
#include <tuple>
using namespace std;
using V=array<double,3>;
struct Mesh{vector<V> pt;vector<array<int,3>> tri;V lo={1e5,1e5,1e5},hi={-1e5,-1e5,-1e5};};
struct Interval{int key;float a,b;};
struct Hit{int key;float z;};
using Rays=vector<Interval>;
map<int,Mesh> obj;map<int,Rays> cache;
double pitch=.09;int ax,xx,yy;const int W=30000;
int lower(double p){return int(floor(p/pitch))+10000;}
double coord(int n,double offset){return (n-10000+offset)*pitch;}
double ox=.361127,oy=.579385;
Rays raster(int id){
 Mesh&m=obj[id];Rays res;vector<Hit> cloud;
 for(auto& f:m.tri){
  V a=m.pt[f[0]],b=m.pt[f[1]],c=m.pt[f[2]];
  double bx=b[xx]-a[xx],by=b[yy]-a[yy],cx=c[xx]-a[xx],cy=c[yy]-a[yy],det=bx*cy-by*cx;
  if(abs(det)<1e-13)continue;
  int j0=lower(min({a[yy],b[yy],c[yy]})),j1=lower(max({a[yy],b[yy],c[yy]}));
  int i0=lower(min({a[xx],b[xx],c[xx]})),i1=lower(max({a[xx],b[xx],c[xx]}));
  for(int j=j0;j<=j1;j++){
   double y=coord(j,oy)-a[yy];
   for(int i=i0;i<=i1;i++){
    double x=coord(i,ox)-a[xx],u=(x*cy-y*cx)/det,v=(y*bx-x*by)/det;
    if(u>=0&&v>=0&&u+v<=1)cloud.push_back({j*W+i,float(a[ax]+u*(b[ax]-a[ax])+v*(c[ax]-a[ax]))});
   }
  }
 }
 sort(cloud.begin(),cloud.end(),[](Hit a,Hit b){return a.key==b.key?a.z<b.z:a.key<b.key;});
 int odd=0;
 for(size_t k=0,h=0;k<cloud.size();k=h){
  do{++h;}while(h<cloud.size()&&cloud[h].key==cloud[k].key);
  if((h-k)%2){odd++;continue;}
  for(size_t j=k;j<h;j+=2)res.push_back({cloud[j].key,cloud[j].z,cloud[j+1].z});
 }
 if(odd)cerr<<"odd "<<id<<" "<<ax<<" "<<odd<<" / "<<res.size()<<"\n";
 return res;
}
Rays& get(int id){if(!cache.count(id))cache[id]=raster(id);return cache.at(id);}
const int N=8000;const double ds=.05;
struct Result{
 double da[N]={},db[N]={};double start=0,end=999,minT=0,tip=0;V where={};int n=0;
 inline void delta(double x,double sign){
  int i=max(0,int(ceil(x/ds)));if(i>=N)return;
  da[i]+=sign;db[i]-=x*sign;
 }
 inline void add(double a,double b,double c,double d,int key,int sign){
  if(sign<0){swap(a,b);swap(c,d);a=-a;b=-b;c=-c;d=-d;}
  double low=c-b,high=d-a;if(high<=.00001||b<=a||d<=c)return;
  n++;start=max(start,high);end=min(end,max(0.,low));
  delta(low,1);delta(d-b,-1);delta(c-a,-1);delta(high,1);
  double score=min({high,b-a,d-c});
  if(score>minT){minT=score;tip=(max(0.,low)+high)*.5;
   where[xx]=coord(key%W,ox);where[yy]=coord(key/W,oy);where[ax]=(max(c,a+tip)+min(d,b+tip))*.5*sign;}
 }
 void done(int i,int j,int dir){
  if(!n)return;
  double v=0,a=0,b=0,at=0,final=0,first=0,last=9999;int kmax=0;vector<pair<int,double>> seq;
  for(int k=0;k*ds<start+ds*2&&k<N;k++){
   a+=da[k];b+=db[k];double value=max(0.,(a*k*ds+b)*pitch*pitch);
   if(k==0)final=value;
   if(value>v){v=value;at=k*ds;kmax=k;}
   if(value>0.002){first=k*ds;last=min(last,k*ds);}
   if(k%5==0&&value>.0001)seq.push_back({k/5,value});
  }
  cout<<i<<" "<<j<<" "<<dir<<" "<<start<<" "<<end<<" "<<at<<" "<<v<<" "<<final<<" "<<n<<" "<<minT<<" "<<tip<<" "<<where[0]<<" "<<where[1]<<" "<<where[2]<<" "<<first<<" "<<last;
  for(auto [k,vv]:seq)cout<<" "<<k<<":"<<vv;
  cout<<"\n";
 }
};
void check(int i,int j,int dir){
 int sign=dir>0?1:-1;
 Mesh &m=obj.at(i),&t=obj.at(j);
 for(int a:{xx,yy})if(m.lo[a]>=t.hi[a]||t.lo[a]>=m.hi[a])return;
 if(sign>0?m.lo[ax]>=t.hi[ax]:t.lo[ax]>=m.hi[ax])return;
 auto &x=get(i),&y=get(j);
 Result r;
 for(size_t a=0,b=0;a<x.size()&&b<y.size();){
  if(x[a].key<y[b].key){a++;continue;}if(y[b].key<x[a].key){b++;continue;}
  for(size_t c=b;c<y.size()&&y[c].key==x[a].key;c++)r.add(x[a].a,x[a].b,y[c].a,y[c].b,x[a].key,sign);
  a++;
 }
 r.done(i,j,dir);
}
int main(int argc,char**argv){
 pitch=atof(argv[1]);if(argc>2){ox=.732023;oy=.264341;}
 FILE*fp=fopen("fine.bin","rb");unsigned id,n,f;
 while(fread(&id,4,1,fp)==1){
  fread(&n,4,1,fp);fread(&f,4,1,fp);auto&m=obj[id];m.pt.resize(n);m.tri.resize(f);
  for(auto&p:m.pt)for(int k=0;k<3;k++){float z;fread(&z,4,1,fp);p[k]=z;m.lo[k]=min(m.lo[k],p[k]);m.hi[k]=max(m.hi[k],p[k]);}
  for(auto&t:m.tri)for(int&z:t){z=0;fread(&z,n>=65536?4:2,1,fp);}
 }
 fclose(fp);int i,j,d;
 vector<array<int,3>> pairs;
 while(cin>>i>>j>>d)pairs.push_back({i,j,d});
 cout<<fixed<<setprecision(5);
 for(ax=0;ax<3;ax++){
  xx=(ax+1)%3;yy=(ax+2)%3;
  cache.clear();
  for(auto q:pairs)if(abs(q[2])==ax+1)check(q[0],q[1],q[2]);
  cout.flush();
 }
 return 0;
}
