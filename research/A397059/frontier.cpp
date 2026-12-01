// Enumerate induced king trees up to translation, then use Burnside's lemma.
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <vector>

using Counts = std::array<std::uint64_t, 8>;
constexpr int limit = 15, side = 2 * limit + 5, center = limit + 2;
constexpr int root = center * side + center;
constexpr std::array<int,8> steps = {-side-1,-side,-side+1,-1,1,side-1,side,side+1};
int target;
std::array<bool,side*side> occupied{}, excluded{};
std::array<int,side*side> degree{};
std::array<int,limit> cells{};
std::array<Counts,limit+1> counts{};

struct Box { int xmin,xmax,ymin,ymax; };
void tally(int n, Box b) {
    auto &row = counts[n];
    ++row[0];
    const int w=b.xmax-b.xmin, h=b.ymax-b.ymin;
    for (int sym=1;sym<8;++sym) {
        if (sym>=4 && w!=h) continue;
        bool ok=true;
        for (int i=0;i<n;++i) {
            int x=cells[i]%side-b.xmin, y=cells[i]/side-b.ymin;
            if (sym>=4) std::swap(x,y);
            if (sym&1) x=w-x;
            if (sym&2) y=h-y;
            if (!occupied[(b.ymin+y)*side+b.xmin+x]) {ok=false;break;}
        }
        if (ok) ++row[sym];
    }
}
// Siblings share the exclusions of earlier siblings, children undo their own.
void visit(int n, Box b, std::vector<int>& frontier) {
    tally(n,b);
    if (n==target) return;
    std::vector<int> newly_excluded;
    const auto original_size=frontier.size();
    for (std::size_t i=0;i<original_size;++i) {
        int v=frontier[i];
        if (excluded[v] || degree[v]!=1) continue;
        occupied[v]=true;
        cells[n]=v;
        for (int d:steps) {
            int u=v+d;
            if (++degree[u]==1 && u>root && !excluded[u] && !occupied[u])
                frontier.push_back(u);
        }
        int x=v%side, y=v/side;
        excluded[v]=true;
        visit(n+1,{std::min(b.xmin,x),std::max(b.xmax,x),
                   std::min(b.ymin,y),std::max(b.ymax,y)},frontier);
        frontier.resize(original_size);
        for (int d:steps) --degree[v+d];
        occupied[v]=false;
        newly_excluded.push_back(v);
    }
    for (int v:newly_excluded) excluded[v]=false;
}
int main(int argc,char** argv) {
    target=argc==2?std::atoi(argv[1]):13;
    if (target<1 || target>limit) return 2;
    cells[0]=root; occupied[root]=true; excluded[root]=true;
    std::vector<int> frontier;
    for (int d:steps) {++degree[root+d]; if (d>0) frontier.push_back(root+d);}
    visit(1,{center,center,center,center},frontier);
    std::cout<<"n,identity,flip_x,flip_y,half_turn,diag,quarter_a,quarter_b,anti_diag,free\n";
    for (int n=1;n<=target;++n) {
        std::uint64_t sum=0;
        std::cout<<n;
        for (auto v:counts[n]) {sum+=v;std::cout<<','<<v;}
        if (sum%8) return 1;
        std::cout<<','<<sum/8<<'\n';
    }
}
