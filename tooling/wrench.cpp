#define main oldmain
#include "scan.cpp"
#undef main
// project all occupied material outboard of the short leg. Circumscribed
// rectangles around pixel samples and the arm tip make this conservative.
int main(int argc,char**argv){
 pitch=atof(argv[1]);
 FILE*fp=fopen("fine.bin","rb");unsigned id,n,f;
 while(fread(&id,4,1,fp)==1){
  fread(&n,4,1,fp);fread(&f,4,1,fp);auto&m=obj[id];m.pt.resize(n);m.tri.resize(f);
  for(auto&p:m.pt)for(int k=0;k<3;k++){float z;fread(&z,4,1,fp);p[k]=z;m.lo[k]=min(m.lo[k],p[k]);m.hi[k]=max(m.hi[k],p[k]);}
  for(auto&t:m.tri)for(int&z:t){z=0;fread(&z,n>=65536?4:2,1,fp);}
 }
 fclose(fp);int id1,d,j,nf;double r;
 int prev=-1;
 while(cin>>id1>>d>>r>>nf){
  ax=abs(d)-1;xx=(ax+1)%3;yy=(ax+2)%3;if(ax!=prev)cache.clear();prev=ax;
  Mesh&m=obj[id1];int s=d>0?1:-1;
  double x=(m.lo[xx]+m.hi[xx])*.5,y=(m.lo[yy]+m.hi[yy])*.5;
  double half=r+.71*pitch;double z=(s>0?m.hi[ax]:-m.lo[ax])+20-half;
  int blocked[362]={};int full=0;
  while(nf--){
   cin>>j;Mesh&t=obj[j];if(full||(s>0?t.hi[ax]:-t.lo[ax])<z||t.hi[xx]<x-73||t.lo[xx]>x+73||t.hi[yy]<y-73||t.lo[yy]>y+73)continue;
   const auto& rays=get(j);
   for(const auto&a:rays){
    if((s>0?a.b:-a.a)<z)continue;
    double dx=coord(a.key%W,ox)-x,dy=coord(a.key/W,oy)-y;
    double rad2=dx*dx+dy*dy;if(rad2>(70+half)*(70+half))continue;
    if(rad2<=half*half){full=1;break;}
    double angle=atan2(dy,dx)*180/M_PI;double ang=asin(half/sqrt(rad2))*180/M_PI;
    int l=int(floor(angle-ang))+360,h=int(ceil(angle+ang))+360;
    int left=l%360,right=h%360;
    blocked[left]++;blocked[right+1]--;if(left>right)blocked[0]++;
   }
  }
  int val=0;cout<<id1<<" ";for(int a=0;a<360;a++){val+=blocked[a];cout<<(full||val>0?'1':'0');}cout<<"\n";
 }
}
