import React from 'react'

const AddProduct = () => {
    return (
        <>
        <div className='container'>
      <div className='row'> 
        <div className="col-md-6 offset-md-3">
            <div className="card">
                <div className="card-body">
                    <form>
                        <div className="mb-3">
                            <label>Enter Product Name</label>
                            <input type="text" 
                            name="productName" 
                            className="form-control" placeholder=" Product Name"/>

                          </div>  


                    </form>
                </div>


            </div>

        </div>
        
         </div>


        </div>
         
        </>
    )
}
export default AddProduct
