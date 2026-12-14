#define main main_scan
#include "scan.cpp"
#undef main
// Separating-axis test for the entire linear sweep, including surface contact.
// Intersect all time intervals for which the two triangles overlap in projection.
V sub(V a,V b){for(int k=0;k<3;k++)a[k]-=b[k];return a;}
V plusV(V a,V b){for(int k=0;k<3;k++)a[k]+=b[k];return a;}
V cross(V a,V b){return {a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]};}
double dot(V a,V b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
struct Tree{V lo={1e4,1e4,1e4},hi={-1e4,-1e4,-1e4};int begin,end,L=-1,R=-1;};
map<int,vector<Tree>> nodes;
int tree(int id,int i,int j){
 auto&m=obj[id];Tree t;t.begin=i;t.end=j;
 for(int q=i;q<j;q++)for(int a:m.tri[q])for(int b=0;b<3;b++){t.lo[b]=min(t.lo[b],m.pt[a][b]);t.hi[b]=max(t.hi[b],m.pt[a][b]);}
 if(j-i>6){
  int a=0;for(int b=1;b<3;b++)if(t.hi[b]-t.lo[b]>t.hi[a]-t.lo[a])a=b;
  int mid=(i+j)/2;
  auto score=[&](array<int,3>x){return m.pt[x[0]][a]+m.pt[x[1]][a]+m.pt[x[2]][a];};
  nth_element(m.tri.begin()+i,m.tri.begin()+mid,m.tri.begin()+j,[&](auto x,auto y){return score(x)<score(y);});
  t.L=tree(id,i,mid);t.R=tree(id,mid,j);
 }
 nodes[id].push_back(t);return nodes[id].size()-1;
}
struct PairTest{
 Mesh &a,&b;const vector<Tree>&A,&B;V offset,dir;double travel,best=-1;
 bool reject(double low,double high,double v,double&left,double&right){
  if(fabs(v)<1e-14)return low>0||high<0;
  low/=v;high/=v;if(v<0)swap(low,high);
  left=max(left,low);right=min(right,high);return left>right;
 }
 void leaf(int i,int j,double left,double right){
  V p[3],q[3],e[3],f[3];
  for(int k=0;k<3;k++){p[k]=plusV(a.pt[a.tri[i][k]],offset);q[k]=b.pt[b.tri[j][k]];}
  for(int k=0;k<3;k++){e[k]=sub(p[(k+1)%3],p[k]);f[k]=sub(q[(k+1)%3],q[k]);}
  auto test=[&](V z){
   double t=sqrt(dot(z,z));if(t<1e-12)return false;for(double&u:z)u/=t;
   double u=dot(z,p[0]),v=dot(z,p[1]),w=dot(z,p[2]),x=dot(z,q[0]),y=dot(z,q[1]),r=dot(z,q[2]);
   return reject(min({x,y,r})-max({u,v,w})-1e-7,max({x,y,r})-min({u,v,w})+1e-7,dot(z,dir),left,right);
  };
  V ne=cross(e[0],e[1]),nf=cross(f[0],f[1]);
  if(test(ne)||test(nf))return;
  for(V x:e)for(V y:f)if(test(cross(x,y)))return;
  for(int k=0;k<3;k++)if(test(cross(e[k],ne))||test(cross(f[k],nf)))return;
  best=max(best,right);
 }
 void search(int i,int j,double left,double right){
  auto&x=A[i];auto&y=B[j];
  for(int k=0;k<3;k++)if(reject(y.lo[k]-x.hi[k]-offset[k]-1e-7,y.hi[k]-x.lo[k]-offset[k]+1e-7,dir[k],left,right))return;
  if(right<=best)return;
  if(x.L<0&&y.L<0){for(int l=x.begin;l<x.end;l++)for(int r=y.begin;r<y.end;r++)leaf(l,r,left,right);}
  else if(y.L<0||(x.L>=0&&x.end-x.begin>=y.end-y.begin)){search(x.L,j,left,right);search(x.R,j,left,right);}
  else{search(i,y.L,left,right);search(i,y.R,left,right);}
 }
};
int main(){
 FILE*fp=fopen("fine.bin","rb");unsigned id,n,f;
 while(fread(&id,4,1,fp)==1){
  fread(&n,4,1,fp);fread(&f,4,1,fp);auto&m=obj[id];m.pt.resize(n);m.tri.resize(f);
  for(auto&p:m.pt)for(int k=0;k<3;k++){float z;fread(&z,4,1,fp);p[k]=z;}
  for(auto&t:m.tri)for(int&z:t){z=0;fread(&z,n>=65536?4:2,1,fp);}
 }
 fclose(fp);int tag,i,j;V o,d;double len;
 while(cin>>tag>>i>>j>>o[0]>>o[1]>>o[2]>>d[0]>>d[1]>>d[2]>>len){
  for(int id:{i,j})if(nodes[id].empty())tree(id,0,obj.at(id).tri.size());
  PairTest t{obj.at(i),obj.at(j),nodes[i],nodes[j],o,d,len};
  t.search(nodes[i].size()-1,nodes[j].size()-1,0,len);
  if(t.best>=0)cout<<tag<<" "<<i<<" "<<j<<" "<<setprecision(9)<<t.best<<endl;
 }
 cerr<<"complete\n";
}
