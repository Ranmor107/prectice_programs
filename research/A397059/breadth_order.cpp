// Generate trees in their unique ordered BFS traversal. Count one D4 representative.
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <utility>

constexpr int limit=15, side=2*limit+5, middle=limit+2, root=middle*side+middle;
constexpr std::array<int,8> steps={-side-1,-side,-side+1,-1,1,side-1,side,side+1};
struct Bounds {int lo_x,hi_x,lo_y,hi_y;};
std::array<int,limit> point{};
std::array<bool,side*side> used{};
std::array<unsigned char,side*side> adjacent{};
std::array<std::uint64_t,limit+1> free_count{}, fixed_count{};
int target;

// Twice the centroid displacement from the box center, multiplied by n.
// If it lies on a symmetry axis, break the tie using the sorted cells.
bool representative(int n, Bounds b, int sx,int sy) {
    int a=2*sx-n*(b.lo_x+b.hi_x), c=2*sy-n*(b.lo_y+b.hi_y);
    if (a<c || c<0) return false;
    if (a>c && c>0) return true;
    std::array<int,limit> base{},other{};
    for (int i=0;i<n;++i)
        base[i]=(point[i]/side-b.lo_y)*side+point[i]%side-b.lo_x;
    std::sort(base.begin(),base.begin()+n);
    for (int g=1;g<8;++g) {
        bool swap_axes=g&4, flip_x=g&1, flip_y=g&2;
        int vx=swap_axes?c:a, vy=swap_axes?a:c;
        if ((flip_x?-vx:vx)!=a || (flip_y?-vy:vy)!=c) continue;
        for (int i=0;i<n;++i) {
            int x=point[i]%side-b.lo_x, y=point[i]/side-b.lo_y;
            int w=b.hi_x-b.lo_x,h=b.hi_y-b.lo_y;
            if (swap_axes) {std::swap(x,y);std::swap(w,h);}
            if (flip_x) x=w-x;
            if (flip_y) y=h-y;
            other[i]=y*side+x;
        }
        std::sort(other.begin(),other.begin()+n);
        if (std::lexicographical_compare(other.begin(),other.begin()+n,base.begin(),base.begin()+n))
            return false;
    }
    return true;
}
void grow(int n,int first_parent,int first_dir,Bounds b,int sx,int sy) {
    ++fixed_count[n];
    if (representative(n,b,sx,sy)) ++free_count[n];
    if (n==target) return;
    for (int parent=first_parent;parent<n;++parent) {
        for (int j=(parent==first_parent?first_dir:0);j<8;++j) {
            int v=point[parent]+steps[j];
            if (v<=root || used[v] || adjacent[v]!=1) continue;
            point[n]=v;
            used[v]=true;
            for (int d:steps) ++adjacent[v+d];
            int x=v%side,y=v/side;
            grow(n+1,parent,j+1,{std::min(x,b.lo_x),std::max(x,b.hi_x),
                 std::min(y,b.lo_y),std::max(y,b.hi_y)},sx+x,sy+y);
            for (int d:steps) --adjacent[v+d];
            used[v]=false;
        }
    }
}
int main(int argc,char** argv) {
    target=argc==2?std::atoi(argv[1]):13;
    if (target<1 || target>limit) return 2;
    used[root]=true;point[0]=root;
    for (int d:steps) ++adjacent[root+d];
    grow(1,0,0,{middle,middle,middle,middle},middle,middle);
    std::cout<<"n,identity,free\n";
    for (int n=1;n<=target;++n)
        std::cout<<n<<','<<fixed_count[n]<<','<<free_count[n]<<'\n';
}
