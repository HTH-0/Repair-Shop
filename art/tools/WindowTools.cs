// 창구 합성 확인용 도구 (Windows PowerShell 5.1, System.Drawing)
//
// 사용법 (PowerShell):
//   Add-Type -TypeDefinition (Get-Content WindowTools.cs -Raw) -ReferencedAssemblies System.Drawing
//   [WindowTools]::MakeKeyed("1A-shop-05.png", "1A-shop-05-keyed.png")
//   [WindowTools]::Composite("1A-shop-05-keyed.png", "1C-view-04.png", "1D-ledge-01.png",
//        "1B-vendor-06.png", "check.png", "check-crop.png", 1.0, 1.0, 0.0)
//
// MakeKeyed : 가게 그림의 마젠타 창 구멍을 투명하게 따낸다.
//             구멍 둘레의 어두운 그림자에 섞인 보랏빛(마젠타 잔상)은 지우지 않고 중립 남색으로 바꾼다.
//             오른쪽 아래 반짝이 표시(제미나이 워터마크)도 옆 조각으로 덮는다(2752x1536 기준 좌표).
// Composite : 층 순서 풍경 -> 손님 -> 가게(구멍이 투명) -> 선반으로 쌓아 확인용 그림을 만든다.
//             손님 그림은 마젠타 배경이면 자동으로 따낸다. 확인용이고 최종 게임 합성은 게임 코드가 한다.
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class WindowTools {
  static byte[] Load(string p,out int w,out int h){
    using(Bitmap s=new Bitmap(p)){ Bitmap b=new Bitmap(s.Width,s.Height,PixelFormat.Format32bppArgb);
      using(Graphics g=Graphics.FromImage(b)){ g.DrawImage(s,0,0,s.Width,s.Height); }
      BitmapData d=b.LockBits(new Rectangle(0,0,b.Width,b.Height),ImageLockMode.ReadOnly,PixelFormat.Format32bppArgb);
      w=b.Width;h=b.Height; byte[] a=new byte[w*h*4]; Marshal.Copy(d.Scan0,a,0,a.Length); b.UnlockBits(d); b.Dispose(); return a; } }
  static void Save(byte[] a,int w,int h,string p){
    Bitmap o=new Bitmap(w,h,PixelFormat.Format32bppArgb); BitmapData d=o.LockBits(new Rectangle(0,0,w,h),ImageLockMode.WriteOnly,PixelFormat.Format32bppArgb);
    Marshal.Copy(a,0,d.Scan0,a.Length); o.UnlockBits(d); o.Save(p,ImageFormat.Png); o.Dispose(); }
  static bool Pink(byte[] a,int i){ int b=a[i],g=a[i+1],r=a[i+2]; int m=Math.Min(r,b); return r>185 && b>185 && g<0.82*m && Math.Abs(r-b)<75; }
  static bool PinkSoft(byte[] a,int i){ int b=a[i],g=a[i+1],r=a[i+2]; return r>g+28 && b>g+28 && r>110 && b>110; }
  static bool Tint(byte[] a,int i){ int b=a[i],g=a[i+1],r=a[i+2]; return r>g+8 && b>g+8; }
  static bool[] Comp(bool[] m,int w,int h,int seed){
    bool[] c=new bool[m.Length]; if(!m[seed]) return c; int[] q=new int[m.Length]; int qh=0,qt=0; q[qt++]=seed; c[seed]=true;
    while(qh<qt){ int p=q[qh++]; int x=p%w,y=p/w;
      if(x>0&&m[p-1]&&!c[p-1]){c[p-1]=true;q[qt++]=p-1;} if(x<w-1&&m[p+1]&&!c[p+1]){c[p+1]=true;q[qt++]=p+1;}
      if(y>0&&m[p-w]&&!c[p-w]){c[p-w]=true;q[qt++]=p-w;} if(y<h-1&&m[p+w]&&!c[p+w]){c[p+w]=true;q[qt++]=p+w;} }
    return c; }
  static bool[] Dilate(bool[] m,int w,int h){ bool[] o=(bool[])m.Clone();
    for(int y=1;y<h-1;y++) for(int x=1;x<w-1;x++){ int p=y*w+x; if(m[p]) continue; if(m[p-1]||m[p+1]||m[p-w]||m[p+w]) o[p]=true; } return o; }
  static bool[] Largest(bool[] m,int w,int h){
    bool[] seen=new bool[m.Length]; int[] q=new int[m.Length]; int best=0,bs=-1;
    for(int st=0;st<m.Length;st++){ if(!m[st]||seen[st]) continue; int qh=0,qt=0; q[qt++]=st; seen[st]=true;
      while(qh<qt){ int p=q[qh++]; int x=p%w,y=p/w;
        if(x>0&&m[p-1]&&!seen[p-1]){seen[p-1]=true;q[qt++]=p-1;} if(x<w-1&&m[p+1]&&!seen[p+1]){seen[p+1]=true;q[qt++]=p+1;}
        if(y>0&&m[p-w]&&!seen[p-w]){seen[p-w]=true;q[qt++]=p-w;} if(y<h-1&&m[p+w]&&!seen[p+w]){seen[p+w]=true;q[qt++]=p+w;} }
      if(qt>best){best=qt;bs=st;} }
    return Comp(m,w,h,bs); }
  static void Bbox(bool[] m,int w,int h,out int x0,out int y0,out int x1,out int y1){
    x0=w;y0=h;x1=0;y1=0; for(int p=0;p<m.Length;p++){ if(!m[p]) continue; int x=p%w,y=p/w; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } }
  static void Patch(byte[] a,int w,int h,int dx,int dy,int sx,int sy,int pw,int ph){
    for(int y=0;y<ph;y++) for(int x=0;x<pw;x++){ int tx=dx+x, ty=dy+y; if(tx<0||ty<0||tx>=w||ty>=h) continue; int d=(ty*w+tx)*4, s=((sy+y)*w+(sx+x))*4; a[d]=a[s];a[d+1]=a[s+1];a[d+2]=a[s+2]; } }

  public static string MakeKeyed(string shopP,string keyedOut){
    int sw,sh; byte[] s=Load(shopP,out sw,out sh); double f=sw/1024.0;
    if(sw==2752 && sh==1536) Patch(s,sw,sh,2580,1366,2410,1366,170,170);   // 워터마크 덮기
    bool[] pk=new bool[sw*sh]; for(int p=0;p<pk.Length;p++) pk[p]=Pink(s,p*4);
    bool[] hole=Comp(pk,sw,sh,(int)(sh*0.44)*sw+sw/2);
    int soft=(int)Math.Ceiling(3*f);
    for(int it=0;it<soft;it++){ bool[] add=new bool[hole.Length];
      for(int y=1;y<sh-1;y++) for(int x=1;x<sw-1;x++){ int p=y*sw+x; if(hole[p]) continue;
        if((hole[p-1]||hole[p+1]||hole[p-sw]||hole[p+sw]) && PinkSoft(s,p*4)) add[p]=true; }
      for(int p=0;p<hole.Length;p++) if(add[p]) hole[p]=true; }
    bool[] near=(bool[])hole.Clone(); int nIt=(int)(30*f); for(int it=0;it<nIt;it++) near=Dilate(near,sw,sh);
    int fixedN=0;
    for(int p=0;p<near.Length;p++){ if(hole[p]||!near[p]) continue; int i=p*4; if(Tint(s,i)){ int g=s[i+1]; s[i+2]=(byte)g; int nb=g+6; s[i]=(byte)(nb>255?255:nb); fixedN++; } }
    for(int p=0;p<hole.Length;p++) if(hole[p]){ s[p*4]=0;s[p*4+1]=0;s[p*4+2]=0;s[p*4+3]=0; }
    Save(s,sw,sh,keyedOut);
    int hx0,hy0,hx1,hy1; Bbox(hole,sw,sh,out hx0,out hy0,out hx1,out hy1);
    return "hole "+(hx1-hx0+1)+"x"+(hy1-hy0+1)+"; tint neutralized "+fixedN;
  }

  // custPath may be "" (no customer). viewZoom 1.0 = whole view fitted to the hole. ledgeH 1.0 = ledge as made.
  // custXOffset: fraction of the hole width to shift the customer from the center.
  public static string Composite(string keyedPath,string viewPath,string ledgePath,string custPath,string layersOut,string cropOut,double viewZoom,double ledgeH,double custXOffset){
    int sw,sh,vw,vh,lw,lh; byte[] keyed=Load(keyedPath,out sw,out sh); byte[] v=Load(viewPath,out vw,out vh); byte[] l=Load(ledgePath,out lw,out lh);
    double f=sw/1024.0;
    bool[] hole=new bool[sw*sh]; for(int p=0;p<hole.Length;p++) hole[p]=keyed[p*4+3]==0;
    hole=Comp(hole,sw,sh,(int)(sh*0.44)*sw+sw/2);
    int hx0,hy0,hx1,hy1; Bbox(hole,sw,sh,out hx0,out hy0,out hx1,out hy1);
    int HW=hx1-hx0+1, HH=hy1-hy0+1; int m8=(int)(4*f);
    bool[] lk=new bool[lw*lh]; for(int p=0;p<lk.Length;p++) lk[p]=!Pink(l,p*4);
    bool[] strip=Largest(lk,lw,lh); int lx0,ly0,lx1,ly1; Bbox(strip,lw,lh,out lx0,out ly0,out lx1,out ly1);
    int trim=(int)((lx1-lx0+1)*0.04); lx0+=trim; lx1-=trim; int sw2=lx1-lx0+1, sh2=ly1-ly0+1;     // 양 끝 4% 잘라 직선으로
    double ls=HW/(double)sw2; int dh=(int)(sh2*ls*ledgeH); int dx0=hx0, dy1=hy1+(int)(13*f); int dy0=dy1-dh+1;
    byte[] outp=new byte[sw*sh*4]; for(int i=0;i<outp.Length;i+=4){ outp[i]=8;outp[i+1]=10;outp[i+2]=16;outp[i+3]=255; }
    double sc=Math.Max((HW+2*m8)/(double)vw,(HH+2*m8)/(double)vh)*viewZoom;
    double ox=hx0-m8+((HW+2*m8)-vw*sc)/2.0, oy=hy1+m8-vh*sc;
    for(int y=hy0-m8-2;y<=hy1+m8+2;y++) for(int x=hx0-m8-2;x<=hx1+m8+2;x++){ if(x<0||y<0||x>=sw||y>=sh) continue; int p=y*sw+x;
      int vx=(int)((x-ox)/sc), vy=(int)((y-oy)/sc); if(vx<0)vx=0; if(vx>=vw)vx=vw-1; if(vy<0)vy=0; if(vy>=vh)vy=vh-1;
      int vi=(vy*vw+vx)*4; outp[p*4]=v[vi]; outp[p*4+1]=v[vi+1]; outp[p*4+2]=v[vi+2]; outp[p*4+3]=255; }
    string info="";
    if(custPath.Length>0){
      int cw,ch; byte[] c=Load(custPath,out cw,out ch);
      bool[] ck=new bool[cw*ch]; for(int p=0;p<ck.Length;p++) ck[p]=!Pink(c,p*4);
      bool[] fig=Largest(ck,cw,ch); int cx0,cy0,cx1,cy1; Bbox(fig,cw,ch,out cx0,out cy0,out cx1,out cy1);
      int cW=cx1-cx0+1, cH=cy1-cy0+1;
      int visibleH=HH-dh;                                   // 선반에 가려지지 않은 구멍 높이
      double topY=hy0+0.22*visibleH;                          // 머리 위 위치
      double figH=0.78*visibleH+0.30*dh;                      // 보이는 부분 + 선반 뒤로 숨는 부분
      double cs=figH/cH; int dW=(int)(cW*cs), dH=(int)figH;
      int ccx=hx0+HW/2+(int)(custXOffset*HW); int tx0=ccx-dW/2, ty0=(int)topY;
      for(int y=0;y<dH;y++) for(int x=0;x<dW;x++){ int sx=cx0+(int)(x/cs), sy=cy0+(int)(y/cs); if(sx>cx1||sy>cy1) continue;
        int sp=sy*cw+sx; if(!fig[sp]) continue; int tx=tx0+x, ty=ty0+y; if(tx<hx0-m8||tx>hx1+m8||ty<hy0-m8||ty>hy1+m8) continue;
        int tp=ty*sw+tx; outp[tp*4]=c[sp*4]; outp[tp*4+1]=c[sp*4+1]; outp[tp*4+2]=c[sp*4+2]; outp[tp*4+3]=255; }
      info=" customer "+dW+"x"+dH+" ("+(100.0*dW/HW).ToString("0")+"% of hole width)";
    }
    for(int p=0;p<sw*sh;p++){ if(keyed[p*4+3]==0) continue; outp[p*4]=keyed[p*4]; outp[p*4+1]=keyed[p*4+1]; outp[p*4+2]=keyed[p*4+2]; outp[p*4+3]=255; }
    for(int y=0;y<dh;y++) for(int x=0;x<HW;x++){ int sx=lx0+(int)(x/ls), sy=ly0+(int)(y/(ls*ledgeH)); if(sx>lx1||sy>ly1) continue;
      int sp=sy*lw+sx; if(!strip[sp]) continue; int tx=dx0+x, ty=dy0+y; if(tx<0||tx>=sw||ty<0||ty>=sh) continue;
      int tp=ty*sw+tx; outp[tp*4]=l[sp*4]; outp[tp*4+1]=l[sp*4+1]; outp[tp*4+2]=l[sp*4+2]; outp[tp*4+3]=255; }
    Save(outp,sw,sh,layersOut);
    int ex0=Math.Max(0,hx0-120), ey0=Math.Max(0,hy0-140), ew=Math.Min(sw-ex0,HW+240), eh=Math.Min(sh-ey0,(hy1-hy0)+360);
    byte[] cr=new byte[ew*eh*4]; for(int y=0;y<eh;y++) Array.Copy(outp,((ey0+y)*sw+ex0)*4,cr,y*ew*4,ew*4);
    Save(cr,ew,eh,cropOut);
    return "hole "+HW+"x"+HH+"; ledge "+dh+" ("+(100.0*dh/HH).ToString("0")+"% of hole);"+info;
  }
}
