import java.util.*;

// The answer is class MedianFinder BELOW (tests first so `java Solution.java` runs them).
public class Solution {
    static void check(double got, double want) { if (Math.abs(got - want) > 1e-9) throw new AssertionError("got " + got + ", want " + want); }
    public static void main(String[] args) {
        MedianFinder m = new MedianFinder();
        m.addNum(1); m.addNum(2);
        check(m.findMedian(), 1.5);
        m.addNum(3);
        check(m.findMedian(), 2.0);

        MedianFinder w = new MedianFinder();
        int[] stream = {5, 2, 8, -1, 7, 7};
        double[] want = {5, 3.5, 5, 3.5, 5, 6};
        for (int i = 0; i < stream.length; i++) { w.addNum(stream[i]); check(w.findMedian(), want[i]); }
        System.out.println("All tests passed");
    }
}

class MedianFinder {
    private final PriorityQueue<Integer> small = new PriorityQueue<>(Collections.reverseOrder()); // max-heap, lower half
    private final PriorityQueue<Integer> large = new PriorityQueue<>();                           // min-heap, upper half

    public void addNum(int num) {
        small.offer(num);
        large.offer(small.poll());                   // largest of the lower half moves up
        if (large.size() > small.size()) small.offer(large.poll());   // keep small >= large in size
    }

    public double findMedian() {
        if (small.size() > large.size()) return small.peek();
        return (small.peek() + (double) large.peek()) / 2;   // double: avoid int overflow / truncation
    }
}
