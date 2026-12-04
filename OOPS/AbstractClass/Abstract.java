public class Abstract{
    public static void Abstract(String[], args)
    {

        Student3 objStudent3 = new Student3();
        Student4 objStudent4 = new Student4();

    }
}

abstract class Student3{
    int age;
    int rollNo;

    // Concreet Method
    public void getStudentData()
    {

    }

    // Abstract Method
    public abstract void print();
}

class Student4{

}