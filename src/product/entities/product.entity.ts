import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";





@Entity()
export class Product {

   @PrimaryColumn({ 
        type: 'uuid', 
        default: () => 'gen_random_uuid()' 
    })
    id: string;

    @Column({type : 'varchar'})
    name : string

    @Column({type : 'varchar' , nullable : true})
    type : string

    @Column({type : 'varchar'})
    description : string
    
    @Column({ type: 'varchar', array: true })
    pictures: string[]

    @Column({ type: 'varchar', array: true })
    size : string[]
    
    @Column({ type: 'varchar', array: true })
    color: string[]

    @Column({type : 'bigint' })
    price : number

    @Column({type : 'int' , default : 20 })
    count : number

    @Column({type : 'int'})
    wage : number
    
    @Column({type : 'int'})
    discount : number
    
    @CreateDateColumn()
    createdAt : Date

    @UpdateDateColumn()
    updatedAt : Date

    @DeleteDateColumn()
    deletedAt : Date

}








