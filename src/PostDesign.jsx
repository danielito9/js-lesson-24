import { Card } from "antd"

export const PostDesign = ({postes}) => {
    return<>
    <Card style={{width:"500px", margin:"0 auto"}}>
    <div key={postes.id}>
        <ul>
            <li>id:{postes.id}</li>
            <li>Title:{postes.title}</li>
            <li>Body:{postes.body}</li>
        </ul>
    </div>
    </Card>
    </>
}